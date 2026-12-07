import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const user = auth.currentUser();
  if (!user) return router.createUrlTree(['/login']);

  const allowedRoles = route.data['allowedRoles'] as string[] | undefined;
  if (!allowedRoles || allowedRoles.includes(user.role)) return true;

  return router.createUrlTree([user.role === 'postulante' ? '/portal' : '/dashboard']);
};