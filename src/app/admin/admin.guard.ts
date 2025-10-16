import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/services/auth.service';
import { isPlatformBrowser } from '@angular/common';

export const authGuard: CanActivateFn = (route, state) => {
  const platformId = inject(PLATFORM_ID);
  const authService = inject(AuthService);
  const router = inject(Router);
  console.info("AuthGuard invoked for route:", state.url);

  // During server-side rendering (SSR) avoid performing client redirects.
  // Allow the server to render the requested route. On the browser, enforce auth.
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const isAuth = authService.isAuthenticated();
  const isExpired = authService.isTokenCookieExpired();

  if (isAuth && !isExpired) {
    console.info("Authenticated, access granted to:", state.url);
    return true;
  }

  console.info("Not authenticated, redirecting to login");
  // router.navigate(['/auth/login']);
  authService.logout(false, state.url); // Clear any stale auth state
  return false;
};
