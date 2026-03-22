// Angular Masterclass: LoginComponent
// Concepts: Standalone component, template-driven forms (NgModel), two-way binding,
// template reference variables, (click) events, @if/@else (new control flow),
// Router navigation with NavigationExtras (query params).
import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  // CommonModule import keeps *ngIf/*ngFor available for "old syntax" demos.
  imports: [CommonModule, FormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = 'admin@ems.local';
  password = 'admin123';

  loading = signal(false);
  error = signal<string | null>(null);

  onSubmit(): void {
    this.error.set(null);
    this.loading.set(true);
    this.auth.login(this.email, this.password).subscribe((res) => {
      this.loading.set(false);
      if (!res.ok) {
        this.error.set(res.message);
        return;
      }
      this.router.navigate(['/dashboard'], { queryParams: { from: 'login' } });
    });
  }
}

