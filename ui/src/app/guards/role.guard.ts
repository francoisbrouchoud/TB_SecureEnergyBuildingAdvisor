import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

export const roleGuard: CanActivateFn = (route, state) => {
  const roles = route.data["roles"] as string[];
  const authService = inject(AuthService);
  const matSnackBar = inject(MatSnackBar);
  const router = inject(Router);

  const userRoles = authService.getRoles();
  console.warn('User roles:', userRoles);

  if(!authService.isLoggedIn()) {
    router.navigate(['/login']);
    matSnackBar.open('Vous devez vous connecter pour accéder à cette page.', 'Fermer', {
      duration: 5000,
    });
    return false;
  }

  if(roles.some((role)=> userRoles?.includes(role))) {
    console.warn('User has the necessary roles to access this page.');
    return true;
  }

  router.navigate(['/']);
  matSnackBar.open('Vous n\'avez pas les autorisations nécessaires pour accéder à cette page.', 'Fermer', {
    duration: 5000,
    horizontalPosition: 'center',
  });
  console.warn('User does not have the necessary roles to access this page.');

  return false;
};
