import { Component } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { NgFor, NgIf } from '@angular/common';
import { AddressService } from '../services/address.service';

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
export class BuildingDataComponent {
  addressControl = new FormControl('', Validators.required);
  heatingControl = new FormControl('', Validators.required);
  yearControl = new FormControl<number | null>(null, [Validators.required, Validators.min(1850), Validators.max(new Date().getFullYear())]);
  
  addresses: any[] = [];
  selectedAddress: any;
  advice: string = '';
  energySaving: string = '';

  constructor(private addressService: AddressService) {}

  searchAddress() {
    const query = this.addressControl.value;
    if (query && query.trim() !== '') {
      this.addressService.searchAddress(query).subscribe((response: any) => {
        this.addresses = response.results;
      });
    }
  }

  selectAddress(address: any) {
    this.selectedAddress = address;
    this.addressControl.setValue(address.attrs.label);
    this.addresses = [];
  }

  
}
