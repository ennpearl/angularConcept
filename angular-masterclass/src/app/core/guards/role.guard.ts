// Angular Masterclass: Role guard (functional)
// Concepts: Parameterized guards + route data + authorization checks.
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

import { AuthService } from '../services/auth.service';
import type { UserRole } from '../../types/api.types';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const roles = (route.data?.['roles'] as UserRole[] | undefined) ?? [];
  if (roles.length === 0) return true;

  return auth.hasRole(roles) ? true : router.createUrlTree(['/dashboard'], { queryParams: { denied: 1 } });
};

