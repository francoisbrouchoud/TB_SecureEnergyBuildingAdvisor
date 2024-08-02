import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CO2ScaleComponent } from '../co2-scale/co2-scale.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-advice-display',
  standalone: true,
  imports: [CommonModule, CO2ScaleComponent, MatIconModule],
  templateUrl: './advice-display.component.html',
  styleUrls: ['./advice-display.component.css']
})
export class AdviceDisplayComponent {
  @Input() advice: string = '';
  @Input() energySaving: string = '';
  @Input() co2Range: string = '';
  @Input() solarPotential: string = '';
  @Input() solarEnergy: string = '';

  solarLevels: number = 0;
  householdConsumption: number = 5000;
  consumptionRatio: number = 0;
  
  constructor() {
    console.error(this.solarPotential);
  }

  ngOnInit(): void {
    this.solarLevels = this.getSolarLevels();
    this.consumptionRatio = this.calculateConsumptionRatio();
  }

  getSolarLevels(): number {
    switch (this.solarPotential) {
      case 'Faible':
        return 1;
      case 'Moyenne':
        return 2;
      case 'Bonne':
        return 3;
      case 'Trés bonne':
        return 4;
      case 'Top':
        return 5;
      default:
        return 0;
    }
  }

  calculateConsumptionRatio(): number {
    const solarEnergyNumber = parseFloat(this.solarEnergy);
    return solarEnergyNumber / this.householdConsumption;
  }
}
