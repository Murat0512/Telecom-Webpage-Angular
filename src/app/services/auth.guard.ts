import { Injectable } from '@angular/core';
import {
  Router,
  CanActivateFn,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
} from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const authService = new AuthService(null as any, new Router());

  if (authService.isLoggedIn()) {
    return true;
  }

  // Redirect to login page
  const router = inject(Router);
  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};

import { inject } from '@angular/core';

export function canActivateIfLoggedIn(): CanActivateFn {
  return (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isLoggedIn()) {
      return true;
    }

    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  };
}
