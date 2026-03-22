// Angular Masterclass: ButtonComponent
// Concepts: Standalone component, input()/output() signals (Angular 17),
// component communication child → parent.
import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button mat-raised-button [color]="color()" [disabled]="disabled()" (click)="clicked.emit()">
      {{ label() }}
    </button>
  `
})
export class ButtonComponent {
  label = input<string>('Button');
  color = input<'primary' | 'accent' | 'warn'>('primary');
  disabled = input<boolean>(false);

  clicked = output<void>();
}

