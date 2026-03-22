// Angular Masterclass: DateFormatPipe (impure pipe)
// Concepts: Custom impure pipe (recomputes often) + trade-offs/performance discussion.
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dateFormat', standalone: true, pure: false })
export class DateFormatPipe implements PipeTransform {
  transform(value: string | Date | null | undefined, locale: string = 'en-IN'): string {
    if (!value) return '-';
    const date = typeof value === 'string' ? new Date(value) : value;
    if (Number.isNaN(date.getTime())) return '-';
    return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short', day: '2-digit' }).format(date);
  }
}

