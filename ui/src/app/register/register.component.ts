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
    this.authService.register(this.registerForm.value).subscribe({
      next: (response) => {
        console.log(response);
        this.matSnackBar.open(response.message, 'Fermer', {
          duration: 5000,
          horizontalPosition: 'center',
        });
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 400) {
          this.matSnackBar.open('Erreur de validation', 'Fermer', {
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
