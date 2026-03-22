// Angular Masterclass: NgRx reducer
// Concepts: NgRx basics (reducers) + immutable updates.
import { createReducer, on } from '@ngrx/store';
import type { Employee } from '../../../types/employee.types';
import { EmployeesActions } from './employees.actions';

export interface EmployeesState {
  loading: boolean;
  employees: Employee[];
  error: string | null;
  lastQuery: string;
}

export const initialEmployeesState: EmployeesState = {
  loading: false,
  employees: [],
  error: null,
  lastQuery: ''
};

export const employeesReducer = createReducer(
  initialEmployeesState,
  on(EmployeesActions.load, (state, { query }) => ({
    ...state,
    loading: true,
    error: null,
    lastQuery: query ?? ''
  })),
  on(EmployeesActions.loadSuccess, (state, { employees }) => ({
    ...state,
    loading: false,
    employees
  })),
  on(EmployeesActions.loadFailure, (state, { message }) => ({
    ...state,
    loading: false,
    error: message
  })),
  on(EmployeesActions.clear, () => initialEmployeesState)
);

