// Angular Masterclass: Departments routes
// Concepts: Lazy loading standalone components, auth guard.
import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const DEPARTMENTS_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./department-list/department-list.component').then((m) => m.DepartmentListComponent)
  }
];

