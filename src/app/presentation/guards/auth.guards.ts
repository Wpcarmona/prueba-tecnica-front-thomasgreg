import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../../application/auth.store';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthStore);
  return auth.isLoggedIn() || inject(Router).createUrlTree(['/login']);
};

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthStore);
  return auth.isAdmin() || inject(Router).createUrlTree(['/']);
};

// Para login y registro: si ya hay sesión no tiene sentido mostrarlos
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthStore);
  return !auth.isLoggedIn() || inject(Router).createUrlTree(['/']);
};
