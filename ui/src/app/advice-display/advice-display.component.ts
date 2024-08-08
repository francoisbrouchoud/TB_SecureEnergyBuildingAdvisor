import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CO2ScaleComponent } from '../co2-scale/co2-scale.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-advice-display',
  standalone: true,
  imports: [CommonModule, RouterModule, CO2ScaleComponent, MatIconModule],
  templateUrl: './advice-display.component.html',
  styleUrls: ['./advice-display.component.css']
})
export class AdviceDisplayComponent {
  @Input() advice: string = '';
  @Input() energySaving: string = '';
  @Input() co2Range: string = '';

  constructor(private router: Router) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}
