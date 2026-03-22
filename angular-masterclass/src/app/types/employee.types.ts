// Angular Masterclass: Employee types
// Concepts: TypeScript strict typing + nested types for forms (Reactive Forms) + API models.

export type EmployeeStatus = 'ACTIVE' | 'INACTIVE';

export interface EmployeeAddress {
  line1: string;
  city: string;
  state: string;
  zip: string;
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: number;
  title: string;
  salary: number;
  hireDate: string; // ISO date string
  status: EmployeeStatus;
  skills: string[];
  address: EmployeeAddress;
  managerId: number | null;
  projectIds: number[];
}

