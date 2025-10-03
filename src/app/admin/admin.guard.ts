import { inject } from '@angular/core';
import type { CanActivateChildFn, CanActivateFn } from '@angular/router';
import { AuthService } from '../auth/services/auth.service';
import { Router } from 'express';

export const authGuard: CanActivateFn = (route, state) => {
  debugger
  console.log(route,state)
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true; // El usuario está autenticado, permite el acceso.
  }

  // El usuario no está autenticado, redirige a la página de login.
  router.navigate(['/auth/login']);
  return false;
};
