import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';
import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, HttpClientModule, MatCardModule, MatButtonModule],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css']
})
export class AccountComponent {
  authService = inject(AuthService);
  accountDetail$ = this.authService.getDetail();

  deleteAccount() {
    if (confirm('Etes-vous sûr de vouloir supprimer votre compte ?')) {
      this.authService.deleteUser(this.authService.getUserDetail()?.id).subscribe(() => {
        this.authService.logout();
        window.location.href = '/'; 
      });
    }
  }
}
