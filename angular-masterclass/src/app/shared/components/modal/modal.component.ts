// Angular Masterclass: ModalComponent
// Concepts: Content projection + ContentChild + HostListener + Input/Output EventEmitter.
import { Component, ContentChild, EventEmitter, HostListener, Input, Output, TemplateRef } from '@angular/core';
import { NgIf, NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [NgIf, NgTemplateOutlet],
  template: `
    <div *ngIf="open" class="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
        <div class="p-4 border-b flex items-center justify-between">
          <div class="font-medium">{{ title }}</div>
          <button class="px-3 py-1 rounded hover:bg-gray-100" (click)="close()">✕</button>
        </div>
        <div class="p-4">
          <ng-container *ngIf="bodyTpl; else projected" [ngTemplateOutlet]="bodyTpl" />
          <ng-template #projected>
            <ng-content />
          </ng-template>
        </div>
      </div>
    </div>
  `
})
export class ModalComponent {
  @Input() open = false;
  @Input() title = 'Modal';

  @Output() closed = new EventEmitter<void>();

  @ContentChild(TemplateRef) bodyTpl?: TemplateRef<unknown>;

  @HostListener('document:keydown.escape')
  onEsc(): void {
    if (this.open) this.close();
  }

  close(): void {
    this.open = false;
    this.closed.emit();
  }
}

