import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { Observable } from 'rxjs';
import { UserDetail } from '../../interfaces/user-detail';
import { TrainingContent } from '../../models/training-content.model';
import { TrainingService } from '../../services/training.service';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatTableModule, MatIcon, ReactiveFormsModule]
})

export class AdminComponent implements OnInit {
  users$!: Observable<UserDetail[]>;
  trainings$!: Observable<TrainingContent[]>;
  displayedColumns: string[] = ['name', 'email', 'role', 'isLoginOlderThanOneYear', 'actions'];
  trainingColumns: string[] = ['title', 'path', 'actions'];

  constructor(
    private trainingService: TrainingService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.users$ = this.authService.getAll();
    this.trainings$ = this.trainingService.getTrainingContents();
  }

  // Delete user with confirmation
  deleteUser(userId: string) {
    if (confirm('Etes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.authService.deleteUser(userId).subscribe(() => {
        this.snackBar.open('Utilisateur supprimé avec succès.', 'Fermer', {
          duration: 5000,
          horizontalPosition: 'center',
        });
        this.users$ = this.authService.getAll(); 
      });
    }
  }

  editTraining(trainingId: number) {
    this.router.navigate([`/admin/edit-training/${trainingId}`]);
  }
}