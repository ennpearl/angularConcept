// Angular Masterclass: EmployeeDetailComponent
// Concepts: Route parameters/resolved data, Async patterns via toSignal(),
// @switch/@case in template, ViewChild demo.
import { Component, ChangeDetectionStrategy, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import type { Employee } from '../../../types/employee.types';
import { SalaryPipe } from '../../../shared/pipes/salary.pipe';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, SalaryPipe, DateFormatPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './employee-detail.component.html'
})
export class EmployeeDetailComponent {
  private readonly route = inject(ActivatedRoute);

  // Resolver data typed through runtime checks in resolver.
  employee = toSignal(this.route.data.pipe(map((d) => d['employee'] as Employee | null)), { initialValue: null });

  // ViewChild demo (template reference variable on an element).
  @ViewChild('titleEl', { static: true }) titleEl?: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    this.titleEl?.nativeElement.focus?.();
  }
}

