import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const matSnackBar = inject(MatSnackBar);

  if(inject(AuthService).isLoggedIn()) {
    return true;
  }

  matSnackBar.open('Vous devez vous connecter pour accéder à cette page.', 'Fermer', {
    duration: 5000,
    horizontalPosition: 'center',
  });

  inject(Router).navigate(['/']);
  return false;
};
