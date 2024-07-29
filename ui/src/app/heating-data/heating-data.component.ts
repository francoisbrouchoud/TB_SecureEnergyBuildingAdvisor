import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-heating-data',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    CommonModule
  ],
  templateUrl: './heating-data.component.html',
  styleUrls: ['./heating-data.component.css']
})
export class HeatingDataComponent {
  @Input() heatingControl = new FormControl('', Validators.required);
  @Input() yearControl = new FormControl<number | null>(null, [Validators.required, Validators.min(1850), Validators.max(new Date().getFullYear())]);
}
