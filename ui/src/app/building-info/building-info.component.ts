import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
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
    CommonModule
  ],
  templateUrl: './building-info.component.html',
  styleUrls: ['./building-info.component.css']
})
export class BuildingInfoComponent {
  @Input() heatingControl = new FormControl('');
  @Input() yearControl = new FormControl<number | null>(null, [
    Validators.min(1850),
    Validators.max(new Date().getFullYear())
  ]);
  
  currentYear: number = new Date().getFullYear();
}
