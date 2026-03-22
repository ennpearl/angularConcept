// Angular Masterclass: Core module (NgModule example)
// Concepts: NgModule is NOT required for standalone apps, but this file demonstrates
// the classic "CoreModule" pattern (singleton services, interceptors) for migration/interop.
import { NgModule, Optional, SkipSelf } from '@angular/core';

@NgModule({})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parent: CoreModule | null) {
    if (parent) {
      throw new Error('CoreModule should only be imported once.');
    }
  }
}

