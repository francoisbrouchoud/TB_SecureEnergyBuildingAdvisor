import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CO2ScaleComponent } from '../co2-scale/co2-scale.component';

@Component({
  selector: 'app-advice-display',
  standalone: true,
  imports: [CommonModule, CO2ScaleComponent],
  templateUrl: './advice-display.component.html',
  styleUrls: ['./advice-display.component.css']
})
export class AdviceDisplayComponent {
  @Input() advice: string = '';
  @Input() energySaving: string = '';
  @Input() co2Range: string = '';
  @Input() solarPotential: string = '';
  @Input() solarEnergy: string = '';
}
