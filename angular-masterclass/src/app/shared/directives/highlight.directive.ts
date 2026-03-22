// Angular Masterclass: HighlightDirective (attribute directive)
// Concepts: Custom attribute directive, ElementRef/Renderer2, HostListener/HostBinding.
import { Directive, ElementRef, HostBinding, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({ selector: '[appHighlight]', standalone: true })
export class HighlightDirective {
  @Input('appHighlight') color: string = '#fff3cd';

  @HostBinding('style.transition') transition = 'background-color 120ms ease-in-out';

  private readonly el = this.elementRef.nativeElement as HTMLElement;

  constructor(
    private readonly elementRef: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2
  ) {}

  @HostListener('mouseenter')
  onEnter(): void {
    this.renderer.setStyle(this.el, 'backgroundColor', this.color);
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.renderer.removeStyle(this.el, 'backgroundColor');
  }
}

