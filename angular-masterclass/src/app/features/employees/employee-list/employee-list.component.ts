// Angular Masterclass: EmployeeListComponent
// Concepts: RxJS search (debounce) + NgRx store/effects, takeUntilDestroyed,
// template binding, pipes, directives, OnPush + trackBy.
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged, startWith, tap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';

import { SalaryPipe } from '../../../shared/pipes/salary.pipe';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { HighlightDirective } from '../../../shared/directives/highlight.directive';
import { PermissionDirective } from '../../../shared/directives/permission.directive';
import type { Employee } from '../../../types/employee.types';
import { EmployeesActions } from '../state/employees.actions';
import { selectEmployees, selectEmployeesLoading } from '../state/employees.selectors';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    SalaryPipe,
    DateFormatPipe,
    HighlightDirective,
    PermissionDirective
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent {
  private readonly store = inject(Store);

  search = new FormControl<string>('', { nonNullable: true });
  readonly loading = toSignal(this.store.select(selectEmployeesLoading), { initialValue: false });

  readonly employees = toSignal(this.store.select(selectEmployees), { initialValue: [] as Employee[] });

  constructor() {
    // RxJS search → dispatch action → NgRx effect performs HTTP → reducer updates state.
    this.search.valueChanges
      .pipe(
        startWith(this.search.value),
        debounceTime(250),
        distinctUntilChanged(),
        tap((q) => this.store.dispatch(EmployeesActions.load({ query: q }))),
        takeUntilDestroyed()
      )
      .subscribe();

    // Initial load
    this.store.dispatch(EmployeesActions.load({ query: this.search.value }));
  }

  trackById(_: number, e: Employee): number {
    return e.id;
  }
}

