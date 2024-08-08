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

  // Check if the user is logged in
  if(!authService.isLoggedIn()) {
    router.navigate(['/login']);
    matSnackBar.open('Vous devez vous connecter pour accéder à cette page.', 'Fermer', {
      duration: 5000,
    });
    return false;
  }

  // Check if the user has the required role
  if(roles.some((role)=> userRoles?.includes(role))) {
    return true;
  }

  router.navigate(['/']);
  matSnackBar.open('Vous n\'avez pas les autorisations nécessaires pour accéder à cette page.', 'Fermer', {
    duration: 5000,
    horizontalPosition: 'center',
  });
  return false;
};
