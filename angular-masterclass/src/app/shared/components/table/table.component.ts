// Angular Masterclass: TableComponent
// Concepts: Reusable component, typed @Input(), @for (new control flow), trackBy.
import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

export interface TableColumn<T extends object> {
  key: keyof T & string;
  header: string;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [MatTableModule, NgIf],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <table mat-table [dataSource]="data" class="w-full" *ngIf="data?.length; else empty">
      @for (col of columns; track col.key) {
        <ng-container [matColumnDef]="col.key">
          <th mat-header-cell *matHeaderCellDef>{{ col.header }}</th>
          <td mat-cell *matCellDef="let row">{{ row[col.key] }}</td>
        </ng-container>
      }

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
    </table>

    <ng-template #empty>
      <div class="text-sm text-gray-500 py-8 text-center">No data</div>
    </ng-template>
  `
})
export class TableComponent<T extends object> {
  @Input({ required: true }) data: T[] = [];
  @Input({ required: true }) columns: Array<TableColumn<T>> = [];

  get displayedColumns(): string[] {
    return this.columns.map((c) => c.key);
  }
}

