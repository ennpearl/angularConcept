// Angular Masterclass: App shell component
// Concepts: Standalone component, RouterOutlet, Router events, ViewChild, HostListener,
// parent-level layout for feature navigation, Signals for UI state.
import { Component, HostListener, ViewChild, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { NgIf } from '@angular/common';
import { filter } from 'rxjs';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';

import { AuthService } from './core/services/auth.service';
import { PermissionDirective } from './shared/directives/permission.directive';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NgIf,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    PermissionDirective
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly router = inject(Router);
  readonly auth = inject(AuthService);

  @ViewChild(MatSidenav) sidenav?: MatSidenav;

  title = 'Angular Masterclass – EMS';
  currentUrl = signal<string>('/');

  constructor() {
    // Router events demo (Routing concept).
    this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)).subscribe((e) => {
      this.currentUrl.set(e.urlAfterRedirects);
    });
  }

  @HostListener('window:keydown.control.k', ['$event'])
  onCtrlK(ev: KeyboardEvent): void {
    // HostListener demo: quick nav to employees.
    ev.preventDefault();
    this.router.navigate(['/employees'], { queryParams: { via: 'ctrlk' } });
  }

  toggleNav(): void {
    this.sidenav?.toggle();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
