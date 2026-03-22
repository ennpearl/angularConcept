// Angular Masterclass: CanDeactivate guard (functional)
// Concepts: CanDeactivate to prevent losing unsaved Reactive Form changes.
import { CanDeactivateFn } from '@angular/router';

export interface HasPendingChanges {
  hasPendingChanges(): boolean;
}

export const pendingChangesGuard: CanDeactivateFn<HasPendingChanges> = (component) => {
  return component.hasPendingChanges() ? confirm('You have unsaved changes. Leave anyway?') : true;
};

