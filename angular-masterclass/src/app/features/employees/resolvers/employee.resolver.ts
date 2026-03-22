// Angular Masterclass: Employee resolver (functional)
// Concepts: Route resolvers, inject(), typed resolver data.
import { ResolveFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { inject } from '@angular/core';
import { catchError, of } from 'rxjs';

import { EmployeeService } from '../../../core/services/employee.service';
import type { Employee } from '../../../types/employee.types';

export const employeeResolver: ResolveFn<Employee | null> = (route: ActivatedRouteSnapshot) => {
  const api = inject(EmployeeService);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  if (!Number.isFinite(id)) return of(null);

  return api.getById(id).pipe(
    catchError(() => {
      router.navigate(['/employees'], { queryParams: { missing: id } });
      return of(null);
    })
  );
};

