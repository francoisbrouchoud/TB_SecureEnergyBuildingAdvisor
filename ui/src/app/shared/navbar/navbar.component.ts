import { Location } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu'; 
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatToolbarModule,
    MatIconModule,
    MatMenuModule, 
    RouterLink, 
    CommonModule
  ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  authService = inject(AuthService);
  matSnackBar = inject(MatSnackBar);
  router = inject(Router);
  location = inject(Location);

  isLoggedIn() {
    return this.authService.isLoggedIn();
  }

  isAdmin(): boolean {
    const userDetails = this.authService.getUserDetail();
    return userDetails && userDetails.roles.includes('Admin');
  }

  logout() {
    this.authService.logout();
    this.matSnackBar.open('Vous vous êtes déconnecté.', 'Fermer', {
      duration: 5000,
      horizontalPosition: 'center',
    });
    this.router.navigate(['/login']);
  }

  goBack() {
    this.location.back();
  }

  possibleToGoBack(): boolean {
    return window.history.length > 1;
  }
}
