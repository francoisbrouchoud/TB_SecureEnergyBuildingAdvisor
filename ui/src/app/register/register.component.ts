import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RoleService } from '../services/role.service';
import { first, Observable } from 'rxjs';
import { Role } from '../interfaces/role';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatInputModule, MatToolbarModule],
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
  errorMessage: string = '';

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    },
    {
      validators: this.passwordMatchValidator,
    });

    this.roles$ = this.roleService.getRoles();
  }

  passwordMatchValidator(group: FormGroup): { [key: string]: any } | null {
    return group.get('password')!.value === group.get('confirmPassword')!.value ? null : { mismatch: true };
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
          if (err.status === 400) {
            if (err.error[0].code === "PasswordRequiresNonAlphanumeric") {
              this.errorMessage = 'Le mot de passe doit contenir au moins un caractère non alphanumérique.';
            } else if (err.error[0].code === "PasswordRequiresLower") {
              this.errorMessage = 'Le mot de passe doit contenir au moins une lettre minuscule.';
            } else if (err.error[0].code === "PasswordRequiresUpper") {
              this.errorMessage = 'Le mot de passe doit contenir au moins une lettre majuscule.';
            } else if (err.error[0].code === "DuplicateUserName") {
              this.errorMessage = 'Le compte existe déjà.';
            } else if (err.error[0].code === "PasswordTooShort") {
              this.errorMessage = 'Le mot de passe doit contenir au moins 8 caractères.';
            } else {
              this.errorMessage = 'Une erreur inconnue est survenue.';
            }

            this.matSnackBar.open(this.errorMessage, 'Fermer', {
              duration: 5000,
              horizontalPosition: 'center',
            });
          }
          console.error(err);
        },
        complete: () => console.log('Enregistrement réussi')
      });
    }
  }
}
