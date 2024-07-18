import { Component, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';
import { UserDetail } from '../interfaces/user-detail';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, HttpClientModule, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './userlist.component.html',
  styleUrls: ['./userlist.component.css']
})
export class UserlistComponent {
  authService = inject(AuthService);
  users$: Observable<UserDetail[] | null> = this.authService.getAll();

  displayedColumns: string[] = ['name', 'email', 'role', 'actions'];

  deleteUser(id: string) {
    // Implémentation de la suppression de l'utilisateur
  }
}
