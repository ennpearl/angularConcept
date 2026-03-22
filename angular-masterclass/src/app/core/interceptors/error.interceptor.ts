// Angular Masterclass: Error interceptor (functional)
// Concepts: Centralized HTTP error handling with catchError + rethrow,
// demonstrating interceptors and global snackbar notifications (Material).
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((err) => {
      const message =
        err?.error?.message ??
        (typeof err?.message === 'string' ? err.message : 'Something went wrong');

      snackBar.open(message, 'Dismiss', { duration: 3500 });
      return throwError(() => err);
    })
  );
};

