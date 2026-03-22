// Angular Masterclass: NgRx selectors
// Concepts: NgRx basics (selectors) for derived state.
import { createFeatureSelector, createSelector } from '@ngrx/store';
import type { EmployeesState } from './employees.reducer';

export const selectEmployeesState = createFeatureSelector<EmployeesState>('employees');

export const selectEmployees = createSelector(selectEmployeesState, (s) => s.employees);
export const selectEmployeesLoading = createSelector(selectEmployeesState, (s) => s.loading);
export const selectEmployeesError = createSelector(selectEmployeesState, (s) => s.error);
export const selectEmployeesLastQuery = createSelector(selectEmployeesState, (s) => s.lastQuery);

