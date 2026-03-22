# AngularConcept

Hands-on **Angular 17** training project: an Employee Management System (EMS) that demonstrates real patterns—routing, forms, HTTP, RxJS, signals, NgRx, guards, interceptors, and more—using **TypeScript** throughout.

**Repository:** [github.com/ennpearl/angularConcept](https://github.com/ennpearl/angularConcept)

---

## Who this is for

- Developers who want a **single runnable app** where each concept maps to concrete files.
- Anyone brushing up on **TypeScript** before or alongside Angular.

---

## Learn TypeScript (clear path)

Angular is written in TypeScript. Use this order so the language feels familiar before you dive into components and DI.

### 1. Core syntax (first sessions)

| Topic | What to understand | Practice in this repo later |
|--------|-------------------|-----------------------------|
| **Types & interfaces** | Primitives, union types (e.g. `A` or `B`), optional props (`?`), `interface` vs `type` | Model shapes in services (e.g. `Employee`) in `angular-masterclass/src/app/core/` |
| **Functions** | Parameter types, return types, arrow functions | Methods in `*.service.ts` files |
| **Classes** | `constructor`, `public`/`private`/`readonly`, inheritance | Services and some components |
| **Generics** | `Array<T>`, `Observable<T>`, custom generic functions | `HttpClient.get<Employee[]>(...)`, RxJS operators |

Official reference: [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html).

### 2. Modules & tooling

| Topic | What to understand |
|--------|-------------------|
| **ES modules** | `import` / `export`, default vs named exports | Every `*.ts` file under `src/app/` |
| **tsconfig** | `strict`, paths, `lib` | `angular-masterclass/tsconfig.json`, `tsconfig.app.json` |

### 3. Async patterns (before RxJS-heavy screens)

| Topic | What to understand |
|--------|-------------------|
| **Promises** | `async`/`await`, `.then()` | Interop with APIs; Angular often uses Observables instead |
| **Observables** | Streams, subscribe, completion | Employee list search, HTTP calls—see concept index below |

### 4. How Angular uses TypeScript

| Idea | Where you see it |
|------|------------------|
| **Decorators** | `@Component`, `@Injectable` on classes |
| **Dependency injection** | Constructor injection or `inject()` with typed tokens |
| **Template type checking** | Bindings checked against component class fields |
| **Strict null checks** | `strict: true`—handle `null`/`undefined` explicitly |

After the handbook basics, open **`angular-masterclass/README.md`** for a **file-by-file concept index** (pipes, directives, signals, NgRx, etc.).

---

## Prerequisites

- **Node.js** 18.x or 20.x LTS ([nodejs.org](https://nodejs.org/))
- **npm** (comes with Node)
- A modern browser (Chrome/Edge recommended for dev tools)

Check versions:

```bash
node -v
npm -v
```

---

## Run the project locally

All application code lives in the **`angular-masterclass/`** folder.

### 1. Install dependencies

```bash
cd angular-masterclass
npm install
```

### 2. Start the mock API (terminal 1)

```bash
npm run backend
```

JSON Server serves data from `backend/db.json` at **http://localhost:3000**.

### 3. Start the Angular app (terminal 2)

```bash
npm run start
```

Open **http://localhost:4200**.

### 4. Demo logins

| Role | Email | Password |
|------|--------|----------|
| Admin | `admin@ems.local` | `admin123` |
| HR | `hr@ems.local` | `hr123` |
| Manager | `manager@ems.local` | `manager123` |
| Employee | `employee@ems.local` | `employee123` |

---

## How to study the codebase

1. Read **`angular-masterclass/README.md`** — it lists **exact paths** for each Angular topic.
2. Pick one topic (e.g. “Reactive forms”) and open only those files; run the app and change small things to see errors and behavior.
3. Use your editor’s “Go to definition” on types and `inject()` calls to follow the dependency graph.

---

## Scripts (inside `angular-masterclass/`)

| Command | Purpose |
|---------|---------|
| `npm run start` | Dev server (`ng serve`) |
| `npm run backend` | Mock REST API (`json-server`) |
| `npm run build` | Production build |
| `npm run test` | Unit tests (Karma/Jasmine) |

---

## Publish this repo to GitHub (your account)

Your remote is: **https://github.com/ennpearl/angularConcept**

### One-time: Git on your machine

1. Install [Git for Windows](https://git-scm.com/download/win) if needed.
2. Configure your name and email (use the email tied to GitHub or your noreply address):

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### First push from this folder

From **`AngularConcept`** (this repo root—the folder that contains `README.md` and `angular-masterclass/`):

```bash
cd path\to\AngularConcept
git init
git add .
git commit -m "Initial commit: Angular 17 masterclass EMS training project"
git branch -M main
git remote add origin https://github.com/ennpearl/angularConcept.git
git push -u origin main
```

If GitHub shows the repo as **empty**, these commands upload everything. If you already created files on GitHub (e.g. a README), use `git pull origin main --allow-unrelated-histories` once, resolve any conflicts, then `git push`.

### Authentication

- GitHub no longer accepts account passwords for `git push`. Use **HTTPS + Personal Access Token** or **SSH**.
- **HTTPS:** [Create a fine-grained or classic PAT](https://github.com/settings/tokens), then when Git prompts for a password, paste the token.
- **SSH:** [Add an SSH key to GitHub](https://docs.github.com/en/authentication/connecting-to-github-with-ssh), then set remote:  
  `git remote set-url origin git@github.com:ennpearl/angularConcept.git`

### Make the repo public

On GitHub: open **https://github.com/ennpearl/angularConcept** → **Settings** → **General** → **Danger Zone** → **Change repository visibility** → **Make public** (confirm).

---

## License

Use and share for learning. Add a `LICENSE` file (e.g. MIT) if you want a standard open-source license.
