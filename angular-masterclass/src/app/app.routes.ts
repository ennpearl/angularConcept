import { Routes } from '@angular/router';

// Angular Masterclass: Root routes
// Concepts: Standalone router, lazy loading with loadChildren, redirects, wildcard route.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./features/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES)
  },
  {
    path: 'employees',
    loadChildren: () => import('./features/employees/employees.routes').then((m) => m.EMPLOYEES_ROUTES)
  },
  {
    path: 'departments',
    loadChildren: () => import('./features/departments/departments.routes').then((m) => m.DEPARTMENTS_ROUTES)
  },
  { path: '**', redirectTo: 'dashboard' }
];
