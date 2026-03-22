// Angular Masterclass: DepartmentListComponent
// Concepts: HttpClient typed list, Async rendering with signals via toSignal(),
// @for control flow, built-in pipes (currency/number).
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs';

import { DepartmentService } from '../../../core/services/department.service';
import type { Department } from '../../../types/department.types';

@Component({
  selector: 'app-department-list',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './department-list.component.html'
})
export class DepartmentListComponent {
  private readonly api = inject(DepartmentService);
  departments = toSignal(this.api.list().pipe(startWith([] as Department[])), { initialValue: [] });
}

