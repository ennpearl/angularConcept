// Angular Masterclass: EmployeeService
// Concepts: API → Service → Component layering, typed CRUD with HttpClient,
// RxJS operators (map, catchError, switchMap), query params for search.
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

import { API_BASE_URL } from '../tokens';
import type { Employee } from '../../types/employee.types';

export interface EmployeeQuery {
  q?: string;
  departmentId?: number | null;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  list(query: EmployeeQuery = {}): Observable<Employee[]> {
    let params = new HttpParams();
    if (query.q) params = params.set('q', query.q);
    if (query.departmentId) params = params.set('departmentId', String(query.departmentId));
    return this.http.get<Employee[]>(`${this.apiBaseUrl}/employees`, { params }).pipe(
      catchError((err) => throwError(() => err))
    );
  }

  getById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiBaseUrl}/employees/${id}`).pipe(
      catchError((err) => throwError(() => err))
    );
  }

  create(payload: Omit<Employee, 'id'>): Observable<Employee> {
    return this.http.post<Employee>(`${this.apiBaseUrl}/employees`, payload).pipe(
      catchError((err) => throwError(() => err))
    );
  }

  update(id: number, payload: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.apiBaseUrl}/employees/${id}`, payload).pipe(
      catchError((err) => throwError(() => err))
    );
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiBaseUrl}/employees/${id}`).pipe(
      catchError((err) => throwError(() => err))
    );
  }
}

