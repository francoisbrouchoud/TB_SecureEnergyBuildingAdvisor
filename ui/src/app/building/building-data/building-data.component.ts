import { Component, OnInit } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { AddressService } from '../../services/address.service';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { CO2ScaleComponent } from '../co2-scale/co2-scale.component';
import { AuthService } from '../../services/auth.service';
import { AdviceDisplayComponent } from '../advice-display/advice-display.component';
import { BuildingInfoComponent } from "../building-info/building-info.component";
import { SolarPotentialComponent } from "../solar-potential/solar-potential.component";
import { BuildingService } from '../../services/building.service';

@Component({
  selector: 'app-building-data',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    CommonModule,
    NgIf,
    NgFor,
    AdviceDisplayComponent,
    CO2ScaleComponent,
    BuildingInfoComponent,
    SolarPotentialComponent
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
  solarPotential: string = '';
  solarEnergy: string = '';
  userData: any = {};
  partOfBuildingEquiped: number = 0;
  showSource: boolean = false;

  constructor(
    private addressService: AddressService,
    private authService: AuthService,
    private buildingService: BuildingService
  ) {}

  ngOnInit() {
    if (this.isLoggedIn()) {
      this.loadUserData();
    }

    // Fetch heating on input change
    this.heatingControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => this.getAdvice());

    // Fetch build year on input change
    this.yearControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => this.getAdvice());
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // Save the data to the backend
  saveData() {
    if (this.isLoggedIn()) {
      this.userData = {
        address: this.addressControl.value ?? "",
        egid: this.selectedAddress?.attrs.featureId ?? "",
        heatingType: this.heatingControl.value ?? "",
        year: this.yearControl.value ?? new Date().getFullYear(),
      };

      this.buildingService.saveBuildingData(this.userData).subscribe(response => {
        console.log('Données sauvegardées', response);
      });
    }
  }

  // load user data from the backend
  loadUserData() {
    this.buildingService.getBuildingData().subscribe(data => {
      if (data) {
        this.userData = data;
        this.addressControl.setValue(this.userData.address);
        this.selectAddress({ attrs: { featureId: this.userData.egid, label: this.userData.address } }).then(() => {
          this.heatingControl.setValue(this.userData.heatingType);
          this.yearControl.setValue(this.userData.year);
        });
      }
    });
  }

  selectAddress(address: any): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      this.selectedAddress = address;
      this.addressControl.setValue(address.attrs.label, { emitEvent: false });
      this.advice = '';
      this.energySaving = '';
      this.co2Range = '';
      this.solarPotential = '';
      this.solarEnergy = '';
      this.fetchBuildingDetails(address.attrs.featureId).then(() => {
        this.showSource = true;
        resolve();
      }).catch(error => reject(error));
    });
  }

  // get building details from map geo admin api
  fetchBuildingDetails(featureId: string): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      this.addressService.getBuildingDetails(featureId).subscribe((response: any) => {
        const attributes = response.feature.attributes;
        this.yearControl.setValue(attributes.gbauj);
        this.setHeatingType(attributes.genh1 == 7598 ? attributes.gwaerzh1 : attributes.genh1);
        this.fetchCO2Data(attributes.egid);
        this.fetchSolarData(attributes.gkode, attributes.gkodn);
        this.fetchPartOfBuildingEquiped(attributes.ggdenr);

        if (attributes.gbauj || attributes.genh1) {
          this.showSource = true;
        }
        resolve();
      }, error => reject(error));
    });
  }

  // get part of building equiped from backend
  fetchPartOfBuildingEquiped(ofsNumber: number) {
    this.addressService.getPartOfBuildingEquiped(ofsNumber).subscribe((response: number) => {
      this.partOfBuildingEquiped = response;
    });
  }

  // get co2 data from map geo admin api
  fetchCO2Data(egid: string) {
    this.addressService.getCO2Data(egid).subscribe((response: any) => {
      this.co2Range = response.feature.attributes.co2_range;
    });
  }

  // get co2 data from map geo admin api
  fetchSolarData(gkode: number, gkodn: number) {
    this.addressService.getSolarData(gkode, gkodn).subscribe((response: any) => {
      if (response.results && response.results.length > 0) {
        const solarAttributes = response.results[0].attributes;
        this.solarPotential = solarAttributes.klasse_text.split('##')[1];
        this.solarEnergy = `${solarAttributes.stromertrag * 0.7} kWh/an`;
      }
    });
  }

  // set heating type based on code
  setHeatingType(heatingCode: number) {
    const heatingTypes: { [key: number]: string } = {
      // Aucune
      7500: 'Autre',
      7501: 'PAC',
      7510: 'Géothermie',
      // Sonde géothermique
      7511: 'PAC',
      // Serpentin géothermique
      7512: 'PAC',
      // Eau
      7513: 'PAC',
      7520: 'Gaz',
      7530: 'Mazout',
      7540: 'Bois',
      7541: 'Bois',
      7542: 'Bois',
      7543: 'Bois',
      // Chauffage à distance
      7550: 'CAD',
      7560: 'Electricité',
      7570: 'Solaire',
      7580: 'CAD',
      7581: 'CAD',
      7582: 'CAD',
      // Indéterminée
      7598: 'Autre',
      7599: 'Autre',
      // GWAERZH1
      7400: 'Autre',
      7410: 'PAC',
      7411: 'PAC',
      7420: 'Solaire',
      7421: 'Solaire',
      7430: 'Autre',
      7431: 'Autre',
      7432: 'Autre',
      7433: 'Autre',
      7434: 'Autre',
      7435: 'Autre',
      7436: 'Autre',
      7440: 'Autre',
      7441: 'Autre',
      // Chauffage central électrique
      7450: 'Electricité',
      7451: 'Electricité',
      // Chauffage électrique direct
      7452: 'Electricité',
      7460: 'Autre',
      7461: 'Autre',
      7499: 'Autre'
    };
    const heatingType = heatingTypes[heatingCode];
    this.heatingControl.setValue(heatingType);
  }

  // get advice based on heating type and year
  getAdvice() {
    const heatingType = this.heatingControl.value as string;
    const year = this.yearControl.value;

    if (['PAC', 'Bois', 'Solaire', 'CAD', "Géothermie"].includes(heatingType)) {
      this.advice = 'Félicitations ! Vous avez déjà un système de chauffage écologique basé sur des énergies renouvelables. Que ce soit du bois, une pompe à chaleur ou autre, vous contribuez activement à la protection de notre planète. Les systèmes de chauffage renouvelables ne sont pas seulement durables, mais ils aident aussi à réduire les coûts énergétiques à long terme. Merci de faire partie de la solution et d\'aider à préserver notre environnement.';
    } else if (['Gaz', 'Mazout', 'Electricité'].includes(heatingType)) {
      this.advice = 'Il est temps de changer ! Votre système de chauffage actuel repose sur des combustibles fossiles, limités et nocifs pour l\'environnement. Passer aux énergies renouvelables comme le bois, les pompes à chaleur ou l\'énergie solaire offre de nombreux avantages : réduire vos émissions de CO2, diminuer vos coûts énergétiques à long terme et soutenir un avenir durable. Découvrez les options disponibles et profitez des subventions gouvernementales.';
    }

    if (year !== null) {
      if (year < 1970) {
        this.energySaving = 'En prenant en compte l\'année de construction et le label Minergie, vous pourriez économiser environ 5 fois plus d\'énergie.';
      } else if (year < 1980) {
        this.energySaving = 'En prenant en compte l\'année de construction et le label Minergie, vous pourriez économiser environ 5 fois plus d\'énergie.';
      } else if (year < 1990) {
        this.energySaving = 'En prenant en compte l\'année de construction et le label Minergie, vous pourriez économiser environ 2 fois plus d\'énergie.';
      } else if (year < 2000) {
        this.energySaving = 'En prenant en compte l\'année de construction et le label Minergie, vous pourriez économiser environ 2 fois plus d\'énergie.';
      } else {
        this.energySaving = 'En prenant en compte l\'année de construction, votre maison respecte le label Minergie.';
      }
    }
  }
}
