import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-solar-potential',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './solar-potential.component.html',
  styleUrls: ['./solar-potential.component.css']
})
export class SolarPotentialComponent implements OnInit {
  @Input() solarPotential: string = '';
  @Input() solarEnergy: string = '';
  @Input() householdConsumption: number = 5000;
  @Input() partOfBuildingEquiped: number = 0;

  solarLevels: number = 0;
  solarPotentialTerms: string[] = ['faible', 'moyenne', 'bonne', 'très bonne', 'excellente'];
  numberOfHouseholds: number = 0;
  maxHouseIcons: number = 12; 
  formattedSolarEnergy: string = '';

  ngOnInit(): void {
    this.solarLevels = this.getSolarLevels();
    this.calculateNumberOfHouseholds();
    this.formatSolarEnergy();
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

  calculateNumberOfHouseholds(): void {
    const solarEnergyNumber = parseFloat(this.solarEnergy);
    this.numberOfHouseholds = solarEnergyNumber / this.householdConsumption;
  }

  getFillPercentage(index: number): number {
    const level = this.numberOfHouseholds - index;
    if (level >= 1) {
      return 100;
    } else if (level > 0) {
      return level * 100;
    } else {
      return 0;
    }
  }

  formatSolarEnergy(): void {
    const solarEnergyNumber = parseFloat(this.solarEnergy);
    this.formattedSolarEnergy = Math.round(solarEnergyNumber).toString();
  }

  getHouseArray(): number[] {
    return Array(Math.ceil(this.numberOfHouseholds)).fill(0).map((x, i) => i);
  }

  shouldDisplayHouseIcons(): boolean {
    return this.numberOfHouseholds <= this.maxHouseIcons;
  }
}
