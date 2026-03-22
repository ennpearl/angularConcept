// Angular Masterclass: NgRx effects
// Concepts: NgRx basics (effects), HTTP + RxJS operators (switchMap, catchError, map).
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';

import { EmployeeService } from '../../../core/services/employee.service';
import { EmployeesActions } from './employees.actions';

@Injectable()
export class EmployeesEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(EmployeeService);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeesActions.load),
      switchMap(({ query }) =>
        this.api.list({ q: query?.trim() || undefined }).pipe(
          map((employees) => EmployeesActions.loadSuccess({ employees })),
          catchError(() => of(EmployeesActions.loadFailure({ message: 'Failed to load employees' })))
        )
      )
    )
  );
}

