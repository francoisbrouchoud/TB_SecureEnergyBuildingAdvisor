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
    NgFor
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

  constructor(private addressService: AddressService) {}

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
  }

  selectAddress(address: any) {
    this.selectedAddress = address;
    this.addressControl.setValue(address.attrs.label, { emitEvent: false }); 
    this.addresses = [];
  }
}
