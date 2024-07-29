import { Component, OnInit } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { NgFor, NgIf } from '@angular/common';
import { AddressService } from '../services/address.service';
import { catchError, debounceTime, distinctUntilChanged, of, switchMap } from 'rxjs';
import { CO2ScaleComponent } from "../co2-scale/co2-scale.component";
import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-building-data',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatListModule,
    MatButtonModule,
    CommonModule,
    NgIf,
    NgFor,
    CO2ScaleComponent
],
  templateUrl: './building-data.component.html',
  styleUrls: ['./building-data.component.css']
})
export class BuildingDataComponent implements OnInit {
  addressControl = new FormControl('', Validators.required);
  heatingControl = new FormControl('', Validators.required);
  yearControl = new FormControl<number | null>(null, [Validators.required, Validators.min(1850), Validators.max(new Date().getFullYear())]);
  
  addresses: any[] = [];
  selectedAddress: any;
  advice: string = '';
  energySaving: string = '';
  co2Range: string = '';
  userData: any = {};

  constructor(
    private addressService: AddressService,
    private authService: AuthService 

  ) {}

  ngOnInit() {
    this.addressControl.valueChanges.pipe(
      // to avoid too many requests, we wait for 300ms before sending the request
      debounceTime(300), 
      distinctUntilChanged(),
      switchMap(value => {
        if (value && value.trim() !== '') {
          return this.addressService.searchAddress(value).pipe(
            catchError(error => {
              console.error('Erreur à la récupération de l\'adresse : ', error);
              return of({ results: [] });
            })
          );
        } else {
          return of({ results: [] });
        }
      })
    ).subscribe((response: any) => {
      this.addresses = response.results;
    });

    if (this.isLoggedIn()) {
      this.loadUserData();
    }

    
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }


  saveData() {
    if (this.isLoggedIn()) {
      this.userData = {
        address: this.addressControl.value,
        egid: this.selectedAddress?.attrs.featureId,
        heatingType: this.heatingControl.value,
        year: this.yearControl.value,
      };

      this.authService.saveBuildingData(this.userData).subscribe(response => {
        console.log('Données sauvegardées', response);
      });
    }
  }

  loadUserData() {
    this.authService.getBuildingData().subscribe(data => {
      if (data) {
        this.userData = data;
        this.addressControl.setValue(this.userData.address);
        this.heatingControl.setValue(this.userData.heatingType);
        this.yearControl.setValue(this.userData.year);
        this.selectAddress({ attrs: { featureId: this.userData.egid, label: this.userData.address } });
      }
    });
  }


  selectAddress(address: any) {
    this.selectedAddress = address;
    this.addressControl.setValue(address.attrs.label, { emitEvent: false });
    this.addresses = [];
    this.fetchBuildingDetails(address.attrs.featureId);
  }

  fetchBuildingDetails(featureId: string) {
    this.addressService.getBuildingDetails(featureId).subscribe((response: any) => {
      const attributes = response.feature.attributes;
      this.yearControl.setValue(attributes.gbauj);
      this.setHeatingType(attributes.genh1);
      this.fetchCO2Data(featureId);
    });
  }

  fetchCO2Data(featureId: string) {
    this.addressService.getCO2Data(featureId).subscribe((response: any) => {
      this.co2Range = response.feature.attributes.co2_range;
    });
  }

  setHeatingType(heatingCode: number) {
    const heatingTypes: { [key: number]: string } = {
      7500: 'Aucune',
      7501: 'Pompe à chaleur',
      7510: 'Géothermie',
      7511: 'Sonde géothermique',
      7512: 'Serpentin géothermique',
      7513: 'Eau',
      7520: 'Gaz',
      7530: 'Mazout',
      7540: 'Bois',
      7541: 'Bois',
      7542: 'Bois',
      7543: 'Bois',
      7550: 'Rejets thermiques',
      7560: 'Electricité',
      7570: 'Soleil',
      7580: 'CAD',
      7581: 'CAD',
      7582: 'CAD',
      7598: 'Indéterminée',
      7599: 'Autre'
    };
    const heatingType = heatingTypes[heatingCode];
    this.heatingControl.setValue(heatingType);
  }

  getAdvice() {
    const heatingType = this.heatingControl.value as string;
    const year = this.yearControl.value;

    if (['PAC', 'Bois', 'Solaire', 'CAD'].includes(heatingType)) {
      this.advice = 'Félicitations ! Vous avez déjà un système de chauffage écologique basé sur des énergies renouvelables. Que ce soit du bois, une pompe à chaleur ou autre, vous contribuez activement à la protection de notre planète. Les systèmes de chauffage renouvelables ne sont pas seulement durables, mais ils aident aussi à réduire les coûts énergétiques à long terme. Merci de faire partie de la solution et d\'aider à préserver notre environnement.';
    } else {
      this.advice = 'Il est temps de changer ! Votre système de chauffage actuel repose sur des combustibles fossiles, qui sont limités et nocifs pour l\'environnement. Passer aux énergies renouvelables comme le bois, les pompes à chaleur ou l\'énergie solaire offre de nombreux avantages : vous réduisez vos émissions de CO2, diminuez vos coûts énergétiques à long terme et soutenez un avenir durable. Découvrez les différentes options disponibles et comment vous pouvez bénéficier des programmes de subventions gouvernementaux.';
    }

    if (year !== null) {
      if (year < 1970) {
        this.energySaving = 'Comparé à une maison Minergie, vous pourriez économiser environ 5 fois plus d\'énergie.';
      } else if (year < 1980) {
        this.energySaving = 'Comparé à une maison Minergie, vous pourriez économiser environ 5 fois plus d\'énergie.';
      } else if (year < 1990) {
        this.energySaving = 'Comparé à une maison Minergie, vous pourriez économiser environ 2 fois plus d\'énergie.';
      } else if (year < 2000) {
        this.energySaving = 'Comparé à une maison Minergie, vous pourriez économiser environ 2 fois plus d\'énergie.';
      } else {
        this.energySaving = 'Comparé à une maison Minergie, vous pourriez économiser environ 0.5 fois plus d\'énergie.';
      }
    }
  }
}
