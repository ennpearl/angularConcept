// Angular Masterclass: Application config
// Concepts: provideRouter(), provideHttpClient(), functional interceptors, InjectionToken.
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { API_BASE_URL } from './core/tokens';
import { environment } from '../environments/environment';
import { employeesReducer } from './features/employees/state/employees.reducer';
import { EmployeesEffects } from './features/employees/state/employees.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    importProvidersFrom(MatSnackBarModule),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    // Angular Masterclass: NgRx basics (store + effects + devtools)
    provideStore({ employees: employeesReducer }),
    provideEffects([EmployeesEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: environment.production }),
    { provide: API_BASE_URL, useValue: environment.apiBaseUrl }
  ]
};
