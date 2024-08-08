import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox'; 
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; 
import { RoleService } from '../../services/role.service';
import { Observable } from 'rxjs';
import { Role } from '../../interfaces/role';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { TermsDialogComponent } from '../terms-dialog/terms-dialog.component';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatInputModule, MatToolbarModule, MatIconModule, MatCheckboxModule, MatDialogModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  roleService = inject(RoleService);
  roles$!: Observable<Role[]>;
  fb = inject(FormBuilder);
  registerForm!: FormGroup;
  router = inject(Router);
  confirmPassWordHide: boolean = true;
  passwordHide: boolean = true;
  matSnackBar = inject(MatSnackBar);
  authService = inject(AuthService);
  dialog = inject(MatDialog);
  errorMessage: string = '';

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      acceptTerms: [false, Validators.requiredTrue] 
    },
    {
      validators: this.passwordMatchValidator,
    });

    this.roles$ = this.roleService.getRoles();
  }

  // check if the two passwords match
  passwordMatchValidator(group: FormGroup): { [key: string]: any } | null {
    return group.get('password')!.value === group.get('confirmPassword')!.value ? null : { mismatch: true };
  }

  
  openTermsDialog(): void {
    this.dialog.open(TermsDialogComponent, {
      width: '80%', 
      maxWidth: '1000px' 
    });
  }

  register() {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: (response) => {
          if (response.isSuccess) {
            this.matSnackBar.open(response.message, 'Fermer', {
              duration: 5000,
              horizontalPosition: 'center',
            });
            this.authService.login({
              email: this.registerForm.value.email,
              password: this.registerForm.value.password
            }).subscribe({
              next: (loginResponse) => {
                if (loginResponse.isSuccess) {
                  this.router.navigate(['/'], { replaceUrl: true }); 
                } else {
                  this.matSnackBar.open(loginResponse.message, 'Fermer', {
                    duration: 5000,
                    horizontalPosition: 'center',
                  });
                }
              },
              error: (loginError) => {
                this.matSnackBar.open(loginError.error.message, 'Fermer', {
                  duration: 5000,
                  horizontalPosition: 'center',
                });
              }
            });
          } else {
            this.matSnackBar.open(response.message, 'Fermer', {
              duration: 5000,
              horizontalPosition: 'center',
            });
          }
        },
        error: (err: HttpErrorResponse) => {
          this.handleError(err);
        },
        complete: () => console.log('Enregistrement réussi')
      });
    }
  }

  // List of common errors with their corresponding messages
  private handleError(err: HttpErrorResponse) {
    if (err.status === 400 && err.error[0]) {
      switch (err.error[0].code) {
        case "PasswordRequiresNonAlphanumeric":
          this.errorMessage = 'Le mot de passe doit contenir au moins un caractère non alphanumérique.';
          break;
        case "PasswordRequiresLower":
          this.errorMessage = 'Le mot de passe doit contenir au moins une lettre minuscule.';
          break;
        case "PasswordRequiresUpper":
          this.errorMessage = 'Le mot de passe doit contenir au moins une lettre majuscule.';
          break;
        case "DuplicateUserName":
          this.errorMessage = 'Le compte existe déjà.';
          break;
        case "PasswordTooShort":
          this.errorMessage = 'Le mot de passe doit contenir au moins 8 caractères.';
          break;
        default:
          this.errorMessage = 'Une erreur inconnue est survenue.';
      }

      this.matSnackBar.open(this.errorMessage, 'Fermer', {
        duration: 5000,
        horizontalPosition: 'center',
      });
    } else {
      console.error(err);
      this.matSnackBar.open('Une erreur inconnue est survenue.', 'Fermer', {
        duration: 5000,
        horizontalPosition: 'center',
      });
    }
  }
}
