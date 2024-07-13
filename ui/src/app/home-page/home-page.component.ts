import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import {MatToolbar} from "@angular/material/toolbar";


@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterModule, MatCardModule, MatButtonModule, MatToolbar],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {

}
