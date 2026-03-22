// Angular Masterclass: SalaryPipe (pure pipe)
// Concepts: Custom pure pipe + chaining with built-in currency pipe.
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'salary', standalone: true, pure: true })
export class SalaryPipe implements PipeTransform {
  transform(value: number, currencyCode: string = 'INR'): string {
    if (!Number.isFinite(value)) return '-';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: 0
    }).format(value);
  }
}

