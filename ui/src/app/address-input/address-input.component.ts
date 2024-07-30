import { Component, EventEmitter, Output, OnInit, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { catchError, debounceTime, distinctUntilChanged, of, switchMap } from 'rxjs';
import { AddressService } from '../services/address.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-address-input',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    CommonModule
  ],
  templateUrl: './address-input.component.html',
  styleUrls: ['./address-input.component.css']
})
export class AddressInputComponent implements OnInit {
  @Input() addressControl = new FormControl('');
  @Output() addressSelected = new EventEmitter<any>();

  addresses: any[] = [];

  constructor(private addressService: AddressService) {}

  ngOnInit() {
    this.addressControl.valueChanges.pipe(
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
