// Angular Masterclass: LoaderComponent
// Concepts: Standalone component + Input() signal (Angular 17 input()) + Material spinner.
import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full flex items-center justify-center py-10">
      <mat-progress-spinner [diameter]="diameter()" mode="indeterminate" />
    </div>
  `
})
export class LoaderComponent {
  diameter = input<number>(36);
}

