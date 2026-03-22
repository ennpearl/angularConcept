// Angular Masterclass: Dashboard routes
// Concepts: Protected routes with guards + child routes demo placeholder.
import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard.component').then((m) => m.DashboardComponent)
  }
];

