// Angular Masterclass: InjectionToken demo
// Concepts: Dependency Injection, InjectionToken for config values.
import { InjectionToken } from '@angular/core';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL');

