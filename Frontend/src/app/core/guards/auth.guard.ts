import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';
import { UserType } from '../models';

export const authGuard = (allowedRoles?: UserType[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const toast = inject(ToastService);

    if (!authService.isLoggedIn()) {
      toast.warning('Authentication Required', 'Please log in to access this page.');
      return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
    }

    const role = authService.getUserRole();
    if (allowedRoles && allowedRoles.length > 0 && role) {
      if (!allowedRoles.includes(role)) {
        toast.error('Access Denied', `Your account (${role}) does not have permission to view this resource.`);
        return router.createUrlTree(['/']);
      }
    }

    return true;
  };
};

