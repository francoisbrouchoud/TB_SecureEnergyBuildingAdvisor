import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-co2-scale',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './co2-scale.component.html',
  styleUrls: ['./co2-scale.component.css']
})
export class CO2ScaleComponent {
  @Input() co2Range?: string;

  // color ranges for CO2 emissions green to red
  co2Ranges = [
    { label: '0', color: '#33a357' },
    { label: '0 - 5', color: '#79b752' },
    { label: '5 - 10', color: '#c3d545' },
    { label: '10 - 15', color: '#fff12c' },
    { label: '15 - 20', color: '#edb731' },
    { label: '20 - 25', color: '#d66f2c' },
    { label: '> 25', color: '#cc232a' },
  ];
}
