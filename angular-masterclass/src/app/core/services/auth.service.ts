// Angular Masterclass: AuthService
// Concepts: Injectable service (providedIn:'root'), constructor DI + inject(),
// RxJS (BehaviorSubject), Signals (signal/computed/effect), localStorage persistence.
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, map, of, tap } from 'rxjs';

import { API_BASE_URL } from '../tokens';
import type { AuthSession, AuthUser, UserRole } from '../../types/api.types';

type LoginResult =
  | { ok: true; session: AuthSession }
  | { ok: false; message: string };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  // Signals store (Angular 17+).
  private readonly _sessionSig = signal<AuthSession | null>(this.readSession());
  readonly session = this._sessionSig.asReadonly();
  readonly isLoggedIn = computed(() => !!this._sessionSig());
  readonly role = computed<UserRole | null>(() => this._sessionSig()?.user.role ?? null);

  // RxJS store (classic).
  private readonly _session$ = new BehaviorSubject<AuthSession | null>(this._sessionSig());
  readonly session$ = this._session$.asObservable();

  constructor() {
    // Keep the RxJS store in sync with the Signal store (effect demo).
    effect(() => this._session$.next(this._sessionSig()));
  }

  login(email: string, password: string): Observable<LoginResult> {
    // JSON Server: query users by email & password (mock auth)
    const params = new HttpParams().set('email', email).set('password', password);
    return this.http.get<AuthUser[]>(`${this.apiBaseUrl}/authUsers`, { params }).pipe(
      map((users) => users[0]),
      map((user) => {
        if (!user) return { ok: false, message: 'Invalid credentials' } as const;
        const session: AuthSession = {
          user: { id: user.id, email: user.email, name: user.name, role: user.role },
          token: `mock-token-${user.id}-${Date.now()}`
        };
        return { ok: true, session } as const;
      }),
      tap((result) => {
        if (result.ok) this.setSession(result.session);
      }),
      catchError(() => of({ ok: false, message: 'Login failed (network)' } as const))
    );
  }

  logout(): void {
    this.setSession(null);
  }

  hasRole(roles: UserRole[]): boolean {
    const current = this.role();
    return !!current && roles.includes(current);
  }

  private setSession(session: AuthSession | null): void {
    this._sessionSig.set(session);
    if (session) localStorage.setItem('ems.session', JSON.stringify(session));
    else localStorage.removeItem('ems.session');
  }

  private readSession(): AuthSession | null {
    try {
      const raw = localStorage.getItem('ems.session');
      return raw ? (JSON.parse(raw) as AuthSession) : null;
    } catch {
      return null;
    }
  }
}

