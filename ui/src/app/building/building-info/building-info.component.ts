import { Component, EventEmitter, Output, OnInit, Input} from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { catchError, debounceTime, distinctUntilChanged, of, switchMap } from 'rxjs';
import { AddressService } from '../../services/address.service';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-building-info',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    CommonModule,
    MatListModule
  ],
  templateUrl: './building-info.component.html',
  styleUrls: ['./building-info.component.css']
})
export class BuildingInfoComponent implements OnInit {
  @Input() addressControl = new FormControl('');
  @Input() heatingControl = new FormControl('');
  @Input() yearControl = new FormControl<number | null>(null, [
    Validators.min(1850),
    Validators.max(new Date().getFullYear())
  ]);
  @Output() addressSelected = new EventEmitter<any>();
  
  currentYear: number = new Date().getFullYear();
  addresses: any[] = [];

  constructor(private addressService: AddressService) {}

  ngOnInit() {
    this.addressControl.valueChanges.pipe(
      // wait 300ms after each input to avoid too many requests on map geo admin search api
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
  }

  selectAddress(address: any) {
    this.addressControl.setValue(address.attrs.label, { emitEvent: false });
    this.addressSelected.emit(address);
    this.addresses = [];
  }
}
