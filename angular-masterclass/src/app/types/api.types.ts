// Angular Masterclass: API types
// Concepts: TypeScript interfaces for typed HttpClient responses.

export type UserRole = 'ADMIN' | 'HR' | 'MANAGER' | 'EMPLOYEE';

export interface ApiError {
  message: string;
  status?: number;
  details?: unknown;
}

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthSession {
  user: AuthUser;
  // Mock token used by auth interceptor to demonstrate attaching headers.
  token: string;
}

