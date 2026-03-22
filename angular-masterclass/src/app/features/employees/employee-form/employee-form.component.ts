// Angular Masterclass: EmployeeFormComponent
// Concepts: Reactive Forms (FormBuilder, FormGroup, FormArray), validators (sync + async),
// dynamic fields, form state, valueChanges, route resolver data, CanDeactivate guard integration.
import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  AsyncValidatorFn
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, first, map, switchMap, of } from 'rxjs';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

import { EmployeeService } from '../../../core/services/employee.service';
import { DepartmentService } from '../../../core/services/department.service';
import type { Employee, EmployeeStatus } from '../../../types/employee.types';
import type { Department } from '../../../types/department.types';
import { HasPendingChanges } from '../guards/pending-changes.guard';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs';

function salaryRange(min: number, max: number) {
  return (c: AbstractControl) => {
    const v = Number(c.value);
    if (!Number.isFinite(v)) return { salary: 'notNumber' };
    return v < min || v > max ? { salary: 'outOfRange' } : null;
  };
}

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './employee-form.component.html'
})
export class EmployeeFormComponent implements HasPendingChanges {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(EmployeeService);
  private readonly deptApi = inject(DepartmentService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  saving = signal(false);

  readonly resolvedEmployee = this.route.snapshot.data['employee'] as Employee | null | undefined;
  readonly isEdit = !!this.resolvedEmployee;

  readonly departments = toSignal(this.deptApi.list().pipe(startWith([] as Department[])), { initialValue: [] });

  form = this.fb.nonNullable.group({
    firstName: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(2)]),
    lastName: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(2)]),
    email: this.fb.nonNullable.control(
      '',
      { validators: [Validators.required, Validators.email], asyncValidators: [this.uniqueEmailValidator(this.resolvedEmployee?.id ?? null)] }
    ),
    phone: this.fb.nonNullable.control('', [Validators.required]),
    departmentId: this.fb.nonNullable.control(1, [Validators.required]),
    title: this.fb.nonNullable.control('', [Validators.required]),
    salary: this.fb.nonNullable.control(1200000, [Validators.required, salaryRange(300000, 6000000)]),
    hireDate: this.fb.nonNullable.control('2025-01-01', [Validators.required]),
    status: this.fb.nonNullable.control<EmployeeStatus>('ACTIVE', [Validators.required]),
    skills: this.fb.nonNullable.array(['Angular', 'TypeScript']),
    address: this.fb.nonNullable.group({
      line1: this.fb.nonNullable.control('', [Validators.required]),
      city: this.fb.nonNullable.control('', [Validators.required]),
      state: this.fb.nonNullable.control('', [Validators.required]),
      zip: this.fb.nonNullable.control('', [Validators.required])
    })
  });

  constructor() {
    // Patch existing data if editing.
    if (this.resolvedEmployee) {
      const e = this.resolvedEmployee;
      this.form.patchValue({
        firstName: e.firstName,
        lastName: e.lastName,
        email: e.email,
        phone: e.phone,
        departmentId: e.departmentId,
        title: e.title,
        salary: e.salary,
        hireDate: e.hireDate,
        status: e.status,
        address: e.address
      });
      this.skills.clear();
      for (const s of e.skills) this.skills.push(this.fb.control(s, { nonNullable: true }));
      this.form.markAsPristine();
    }

    // valueChanges Observable demo.
    this.form.valueChanges.pipe(debounceTime(200), distinctUntilChanged()).subscribe();
  }

  get skills(): FormArray {
    return this.form.get('skills') as FormArray;
  }

  addSkill(): void {
    this.skills.push(this.fb.control('', { nonNullable: true, validators: [Validators.required] }));
    this.form.markAsDirty();
  }

  removeSkill(i: number): void {
    this.skills.removeAt(i);
    this.form.markAsDirty();
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const value = this.form.getRawValue();

    const payload: Omit<Employee, 'id'> = {
      ...value,
      // keep mock relations stable for demo
      managerId: this.resolvedEmployee?.managerId ?? null,
      projectIds: this.resolvedEmployee?.projectIds ?? []
    };

    const request$ = this.isEdit
      ? this.api.update(this.resolvedEmployee!.id, { id: this.resolvedEmployee!.id, ...payload })
      : this.api.create(payload);

    request$.pipe(first()).subscribe({
      next: (saved) => {
        this.saving.set(false);
        this.form.markAsPristine();
        this.router.navigate(['/employees', saved.id], { queryParams: { saved: 1 } });
      },
      error: () => {
        this.saving.set(false);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/employees']);
  }

  hasPendingChanges(): boolean {
    return this.form.dirty && !this.saving();
  }

  private uniqueEmailValidator(currentId: number | null): AsyncValidatorFn {
    // Async validator demo: query backend to check if email exists.
    return (control) => {
      const email = String(control.value ?? '').trim();
      if (!email) return of(null);

      return this.api.list({ q: email }).pipe(
        map((employees) => employees.some((e) => e.email === email && e.id !== currentId)),
        map((exists) => (exists ? { emailTaken: true } : null)),
        first()
      );
    };
  }
}

