// Angular Masterclass: PermissionDirective (structural directive)
// Concepts: Custom structural directive (*appPermission), TemplateRef/ViewContainerRef,
// hierarchical DI (injecting AuthService), and role-based UI composition.
import { Directive, Input, TemplateRef, ViewContainerRef, effect, inject } from '@angular/core';

import { AuthService } from '../../core/services/auth.service';
import type { UserRole } from '../../types/api.types';

@Directive({ selector: '[appPermission]', standalone: true })
export class PermissionDirective {
  private readonly tpl = inject(TemplateRef<unknown>);
  private readonly vcr = inject(ViewContainerRef);
  private readonly auth = inject(AuthService);

  private allowed: UserRole[] = [];

  constructor() {
    // React to login/role changes (Signal effect demo inside a directive).
    effect(() => {
      const role = this.auth.role();
      const ok = !!role && this.allowed.includes(role);
      this.vcr.clear();
      if (ok) this.vcr.createEmbeddedView(this.tpl);
    });
  }

  @Input('appPermission')
  set appPermission(value: UserRole | UserRole[]) {
    this.allowed = Array.isArray(value) ? value : [value];
    // The effect above will re-run when auth.role() changes; we also want to apply immediately.
    const role = this.auth.role();
    const ok = !!role && this.allowed.includes(role);
    this.vcr.clear();
    if (ok) this.vcr.createEmbeddedView(this.tpl);
  }
}

