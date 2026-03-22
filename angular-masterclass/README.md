# angular-masterclass (Angular 17+)

Employee Management System (EMS) built to demonstrate Angular concepts in a real-world app.

> **New here?** Start with the repo root [README.md](../README.md) for a **TypeScript learning path**, prerequisites, and **GitHub setup** steps.

## Setup

In one terminal:

```bash
npm install
npm run backend
```

In another terminal:

```bash
npm run start
```

- **Frontend**: `http://localhost:4200`
- **Backend (JSON Server)**: `http://localhost:3000`

## Demo credentials

From `backend/db.json`:

- **Admin**: `admin@ems.local` / `admin123`
- **HR**: `hr@ems.local` / `hr123`
- **Manager**: `manager@ems.local` / `manager123`
- **Employee**: `employee@ems.local` / `employee123`

## Concept index (where to look)

- **Standalone app config + providers**: `src/app/app.config.ts`
- **Root routing + lazy loading**: `src/app/app.routes.ts`
- **Shell layout + router events + HostListener + ViewChild**: `src/app/app.component.ts` / `src/app/app.component.html`

### Components

- **Standalone components**: all `*.component.ts` in `src/app/features/**`
- **Lifecycle hooks**: `src/app/features/employees/employee-detail/employee-detail.component.ts` (`ngAfterViewInit`)
- **Input()/Output() signals**: `src/app/shared/components/button/button.component.ts`

### Templates & data binding

- **Interpolation + bindings + ngModel**: `src/app/features/auth/login/login.component.html`
- **New control flow**: `@if/@else/@for/@switch/@defer` in:
  - `src/app/features/dashboard/dashboard.component.html`
  - `src/app/features/employees/employee-list/employee-list.component.html`
  - `src/app/features/employees/employee-form/employee-form.component.html`
- **Old syntax**: `*ngIf/*ngFor` in `login` + `employee-list`

### Directives

- **Attribute directive (ElementRef/Renderer2 + HostListener/HostBinding)**: `src/app/shared/directives/highlight.directive.ts`
- **Custom structural directive**: `src/app/shared/directives/permission.directive.ts` (`*appPermission`)

### Pipes

- **Pure pipe**: `src/app/shared/pipes/salary.pipe.ts`
- **Impure pipe**: `src/app/shared/pipes/date-format.pipe.ts`
- **Built-in pipes**: `currency/number/json/uppercase` in various templates

### Services & DI

- **Injectable services (providedIn:'root')**: `src/app/core/services/*.service.ts`
- **InjectionToken config**: `src/app/core/tokens.ts` (`API_BASE_URL`)
- **inject() function**: used across guards/interceptors/services

### Routing

- **Auth guard**: `src/app/core/guards/auth.guard.ts`
- **Role guard + route data**: `src/app/core/guards/role.guard.ts`
- **Resolver**: `src/app/features/employees/resolvers/employee.resolver.ts`
- **CanDeactivate**: `src/app/features/employees/guards/pending-changes.guard.ts`
- **Child routes + params**: `src/app/features/employees/employees.routes.ts`

### Forms

- **Template-driven forms**: `src/app/features/auth/login/login.component.ts` + `.html`
- **Reactive forms**: `src/app/features/employees/employee-form/employee-form.component.ts` + `.html`
- **Async validator + FormArray**: `employee-form.component.ts`

### RxJS & Observables

- **Search with debounce + switchMap**: `src/app/features/employees/employee-list/employee-list.component.ts`
- **Unsubscribe pattern**: `takeUntilDestroyed()` in `employee-list`

### Signals

- **Signal state + computed/effect**: `src/app/core/services/auth.service.ts`
- **toSignal() interop**: `dashboard` + `employees`

### HTTP & interceptors

- **HttpClient typed CRUD**: `src/app/core/services/employee.service.ts`
- **Functional interceptors**: `src/app/core/interceptors/*.interceptor.ts`
- **Environment-based API URL**: `src/environments/environment*.ts`

### Performance

- **OnPush**: several components use `ChangeDetectionStrategy.OnPush`
- **trackBy**: `employee-list.component.ts`
- **@defer**: `dashboard.component.html`

## Notes

- This repo intentionally includes a few **NgModule examples** (`core.module.ts`, `shared.module.ts`) to show legacy interop even though the app is standalone-first.
