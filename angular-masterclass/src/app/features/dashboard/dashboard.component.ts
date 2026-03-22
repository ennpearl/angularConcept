// Angular Masterclass: DashboardComponent
// Concepts: Standalone component, Signals + toSignal(), RxJS combineLatest,
// @defer blocks for performance, AsyncPipe-style via signals.
import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, map, startWith } from 'rxjs';

import { AuthService } from '../../core/services/auth.service';
import { EmployeeService } from '../../core/services/employee.service';
import { DepartmentService } from '../../core/services/department.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule, MatIconModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  private readonly auth = inject(AuthService);
  private readonly employeesApi = inject(EmployeeService);
  private readonly departmentsApi = inject(DepartmentService);

  user = this.auth.session;

  employees = toSignal(this.employeesApi.list().pipe(startWith([])), { initialValue: [] });
  departments = toSignal(this.departmentsApi.list().pipe(startWith([])), { initialValue: [] });

  stats = toSignal(
    combineLatest([this.employeesApi.list(), this.departmentsApi.list()]).pipe(
      map(([employees, departments]) => ({
        employeeCount: employees.length,
        departmentCount: departments.length,
        totalPayroll: employees.reduce((sum, e) => sum + e.salary, 0)
      }))
    ),
    { initialValue: { employeeCount: 0, departmentCount: 0, totalPayroll: 0 } }
  );

  topSkills = computed(() => {
    const mapCount = new Map<string, number>();
    for (const e of this.employees()) {
      for (const skill of e.skills) mapCount.set(skill, (mapCount.get(skill) ?? 0) + 1);
    }
    return [...mapCount.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count }));
  });
}

