// Angular Masterclass: Auth interceptor (functional)
// Concepts: HTTP interceptors (Angular 17+ HttpInterceptorFn), inject() in functions,
// attaching headers, reading auth state from service.
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.session()?.token;
  if (!token) return next(req);

  return next(
    req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    })
  );
};

