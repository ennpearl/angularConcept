// Angular Masterclass: Auth feature routes
// Concepts: Standalone routing + lazy loading with loadComponent.
import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent)
  }
];

