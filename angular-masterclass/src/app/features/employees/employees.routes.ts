// Angular Masterclass: Employees routes
// Concepts: Child routes, route params (:id), resolvers, CanDeactivate, role-based guards.
import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';
import { roleGuard } from '../../core/guards/role.guard';
import type { UserRole } from '../../types/api.types';
import { employeeResolver } from './resolvers/employee.resolver';
import { pendingChangesGuard } from './guards/pending-changes.guard';

export const EMPLOYEES_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./employee-list/employee-list.component').then((m) => m.EmployeeListComponent)
      },
      {
        path: 'new',
        canActivate: [roleGuard],
        data: { roles: ['ADMIN', 'HR'] satisfies UserRole[] },
        canDeactivate: [pendingChangesGuard],
        loadComponent: () => import('./employee-form/employee-form.component').then((m) => m.EmployeeFormComponent)
      },
      {
        path: ':id',
        resolve: { employee: employeeResolver },
        loadComponent: () => import('./employee-detail/employee-detail.component').then((m) => m.EmployeeDetailComponent)
      },
      {
        path: ':id/edit',
        canActivate: [roleGuard],
        data: { roles: ['ADMIN', 'HR'] satisfies UserRole[] },
        resolve: { employee: employeeResolver },
        canDeactivate: [pendingChangesGuard],
        loadComponent: () => import('./employee-form/employee-form.component').then((m) => m.EmployeeFormComponent)
      }
    ]
  }
];

