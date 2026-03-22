// Angular Masterclass: NgRx actions
// Concepts: NgRx basics (actions) for state management.
import { createActionGroup, emptyProps, props } from '@ngrx/store';
import type { Employee } from '../../../types/employee.types';

export const EmployeesActions = createActionGroup({
  source: 'Employees',
  events: {
    'Load': props<{ query?: string }>(),
    'Load Success': props<{ employees: Employee[] }>(),
    'Load Failure': props<{ message: string }>(),
    'Clear': emptyProps()
  }
});

