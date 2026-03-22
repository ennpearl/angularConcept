// Angular Masterclass: DepartmentService
// Concepts: HttpClient typed requests, service layer, error handling with catchError.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

import { API_BASE_URL } from '../tokens';
import type { Department } from '../../types/department.types';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  list(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.apiBaseUrl}/departments`).pipe(
      catchError((err) => throwError(() => err))
    );
  }
}

