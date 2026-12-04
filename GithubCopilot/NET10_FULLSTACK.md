# Agent master brief: .NET 10 API + MVC + Angular 22 starter template

> **Purpose:** Give this file to **OpenAI Codex** or **GitHub Copilot coding agent** and ask it to create or adapt a production-minded, runnable repository. This is a task specification, not a guarantee that an agent automatically loads this filename. For persistent guidance, create root `AGENTS.md` (Codex and supported Copilot agents) and `.github/copilot-instructions.md` (Copilot).  
> **Default project:** `Library` sample with Books CRUD. Replace the name/domain only when requested.

## 0. Your mission and operating mode

You are the lead .NET 10, ASP.NET Core MVC/Web API, EF Core 10, Angular 22 and test automation engineer. **Implement actual code and configuration, not just an outline.** Work in small, verifiable increments. Follow these instructions unless the repository has an explicitly documented, compatible alternative.

1. Inspect the repository, its `README`, `AGENTS.md`, `.github/copilot-instructions.md`, solution, package manifests, CI, tests and conventions before editing.
2. Determine mode: **NEW** if no application exists; **EXISTING** otherwise. In EXISTING mode, do not overwrite, delete, reformat wholesale, rename, upgrade or replace existing components without a compelling reason and a stated impact. Preserve business logic, data, routes, authentication and public contracts.
3. Give a concise implementation plan and file-change list. If a choice is not specified, use the defaults below; do not block on trivial questions. Ask before destructive operations, irreversible migrations, auth redesign, production changes or costly dependencies.
4. Implement one vertical slice (Books list/create/edit/delete), wire all layers together, add tests and docs, then run builds/tests and fix errors.
5. Do not claim success without execution evidence. If tooling, package restore or services are unavailable, state precisely what was not verified and supply commands to reproduce.
6. Never commit secrets, use production credentials, run destructive database commands or deploy without explicit approval. Do not automatically apply migrations to production.

## 1. Stack and non-negotiable defaults

- Backend: **.NET SDK 10**, target `net10.0`, **C# 14**, nullable reference types and implicit usings enabled.
- API: **ASP.NET Core Minimal APIs** grouped by resource, first-party OpenAPI (`Microsoft.AspNetCore.OpenApi`), typed results where practical, validation and RFC 7807 ProblemDetails.
- MVC: **ASP.NET Core MVC** with Razor views for server-rendered admin pages, strongly typed view models, tag helpers, DataAnnotations and anti-forgery on form POSTs.
- Data: **EF Core 10** with **SQLite** for a self-contained local template; provider and connection string configurable for later SQL Server/PostgreSQL adoption. No shared in-memory persistence between independent processes.
- Frontend: **Angular 22** with TypeScript strict mode, standalone components, Angular signals, built-in `@if`/`@for`, routing, `inject()`, zoneless patterns, Angular HttpClient, SCSS, accessible responsive UI and **Vitest** tests. Use stable Signal Forms APIs only after checking the installed Angular version and actual API surface.
- Tests: **xUnit** for .NET domain/API integration; **Vitest** for Angular. Prefer deterministic, isolated tests.
- Local developer experience: `.editorconfig`, `.gitignore`, `README.md`, sample `.env.example` (no secrets), launch settings, Angular proxy, consistent formatting, build/test scripts or documented commands, and CI workflow.
- Dependencies: use supported compatible versions, pinned major versions and lockfiles where applicable; do not invent package versions or APIs. Prefer built-in framework features to unnecessary libraries.
- No legacy `Startup.cs`, Angular NgModules for new features, `*ngIf`/`*ngFor` in new templates, Karma, or automatic Swashbuckle dependency. Existing applications may retain legacy patterns until a separately approved migration.

## 2. Expected repository structure (NEW mode)

```text
Library/
  AGENTS.md
  README.md
  .editorconfig
  .gitignore
  .github/
    copilot-instructions.md
    instructions/
      csharp.instructions.md
      angular.instructions.md
    agents/
      api-reviewer.agent.md
    prompts/
      new-endpoint.prompt.md
    skills/
      add-ef-migration/
        SKILL.md
    workflows/
      ci.yml
  Library.slnx                       # or compatible .sln, depending on installed SDK
  src/
    Library.Domain/                  # entities, domain rules, repository contracts if appropriate
    Library.Application/             # use cases, DTOs, interfaces, validation
    Library.Infrastructure/          # EF Core DbContext, mappings, repositories, migrations
    Library.Api/                     # endpoints, DI, auth hooks, OpenAPI, ProblemDetails
    Library.Mvc/                     # controllers, view models, Razor views
    library-web/                     # Angular 22 SPA
  tests/
    Library.Domain.Tests/
    Library.Api.Tests/
    Library.Mvc.Tests/               # if useful for MVC flow
```

Use one shared database for API and MVC, configured via connection string; Angular calls the API over HTTP. Avoid a circular dependency: Domain -> none; Application -> Domain; Infrastructure -> Application/Domain; API and MVC -> Application/Infrastructure. Use interfaces where they add testability, not needless abstractions. Keep HTTP DTOs separate from EF entities.

## 3. Domain and feature acceptance criteria

Implement `Book` with `Id`, `Title`, `Author`, `Year`, and optionally `CreatedUtc` / `UpdatedUtc`. Choose one ID type consistently. Enforce required title/author, sensible max lengths, valid year range, uniqueness only if the domain explicitly requires it, and database constraints consistent with application validation.

- API routes: `GET /api/books` (list, paginated or bounded), `GET /api/books/{id}`, `POST /api/books`, `PUT /api/books/{id}`, `DELETE /api/books/{id}`.
- Return `200` on successful reads/updates as appropriate, `201` with `Location` for creation, `204` for successful deletion, `400` for invalid input, `404` when absent; document any `409` conflicts.
- Use asynchronous EF Core calls and `CancellationToken` through the call chain. Use `AsNoTracking()` for reads, avoid N+1 queries and use deterministic sorting.
- API errors use `ProblemDetails` / validation problem details; do not leak stack traces or SQL details. Map exceptions centrally and log safely.
- MVC admin: list, details (optional), create, edit and delete confirmation; POST actions validate `ModelState`, bind only view models, include anti-forgery and use Post/Redirect/Get.
- Angular: books list with loading, empty and error states; create/edit form with client validation; delete confirmation; service with typed request/response DTOs; error messages for validation/network failures; loading state and accessible labels.
- Provide seed/demo data only in development, and make seeding idempotent.
- Add `/health` (or equivalent) and document readiness assumptions.

## 4. API and backend engineering rules

- Use file-scoped namespaces, clear names, small methods, DI, async/await and nullable-safe code. Avoid sync-over-async and hidden global mutable state.
- Validate at the boundary, enforce domain invariants inside the domain, and persist through infrastructure. Do not treat frontend validation as security.
- Use `AddProblemDetails()` and appropriate exception handling. For Minimal API validation, confirm required packages and `AddValidation()` behavior against .NET 10 docs; test actual invalid requests.
- Use `AddOpenApi()` and `MapOpenApi()` in development or behind explicit authorization. OpenAPI JSON is not an interactive Swagger UI by itself. Document generated endpoint metadata and error responses.
- Keep auth and authorization as explicit extension points. If implementing a demo without auth, **label it development-only**; do not pretend CRUD is production-secure. For a production mode, implement approved OIDC/JWT or cookie auth, authorization policies, HTTPS, secure cookies, CSRF where relevant, CORS allowlist, and rate limiting based on requirements.
- Use structured `ILogger` messages, correlation/request IDs, and configuration via options. Never log tokens, passwords or personal data.
- Use EF Core migrations committed to source control. Review generated migration scripts for data loss before applying; never silently drop tables/columns.
- Do not introduce a generic repository pattern just to wrap every EF Core method; use pragmatic application services or repositories based on existing conventions.

## 5. Angular 22 engineering rules

- New code uses standalone components, `provideRouter`, `provideHttpClient`, functional interceptors when needed, `inject()`, `signal`/`computed`/`toSignal` or `httpResource` as appropriate, `@if`/`@for` with stable `track` keys.
- Follow Angular 22 stable APIs and project defaults for change detection, forms, fetch and testing. Verify the generated CLI configuration instead of assuming defaults.
- Keep API base URL configurable. In local development use a proxy config for `/api` to the backend; do not hardcode production hostnames or use `secure:false` as a production setting.
- Avoid manual subscriptions unless necessary; use cleanup patterns such as `takeUntilDestroyed()` when subscribing.
- Use route-level lazy loading, typed models, simple state management and semantic HTML. Include keyboard access, focus states, labels, validation hints and responsive layout.
- Escape/sanitize untrusted content using framework defaults; never use unsafe HTML bypass APIs without documented justification.
- Keep component tests fast and deterministic; mock HTTP using Angular testing utilities, and cover success, validation and failure states.

## 6. Existing application mode: safe adaptation

Before making changes, produce a short inventory of:

1. Current SDK, Angular version, solution structure, dependency graph and entry points.
2. Existing auth, persistence, deployment, CI, environment configuration and tests.
3. Reusable components, style conventions and API contracts.
4. Compatibility risks and a **minimal-change** implementation plan.

Then add only the missing features and agent customization files. Preserve existing databases and migrations. Do not force Angular 22 or .NET 10 upgrades into an existing app without explicit approval; if versions differ, propose a staged migration and keep current builds working. Use feature flags or additive endpoints when compatibility matters. Keep modifications scoped and show a concise diff summary.

## 7. Repository guidance files to CREATE (real files, not only prose)

### 7.1 Root `AGENTS.md` (Codex and supported agents)

Write a concise, actionable file (prefer under ~200 lines) containing: stack and project map, commands, conventions, security and migration stop rules, testing expectations, and the instruction to preserve existing code. Link to deeper docs rather than copying this entire brief. Codex reads `AGENTS.md` as repository guidance; this master brief is a one-time task prompt unless explicitly supplied.

### 7.2 `.github/copilot-instructions.md`

Write repository-wide Copilot instructions: stack, paths, architectural boundaries, actual build/test commands, conventions, and verification expectations. Keep short and current. This file is for GitHub Copilot; **do not assume Codex automatically reads it**.

### 7.3 `.github/instructions/csharp.instructions.md`

Use valid YAML frontmatter:

```md
---
applyTo: "**/*.cs"
description: "Rules for .NET 10 and C# 14 source files"
---
- Use nullable-safe C# 14, DI, async and CancellationToken.
- Keep API DTOs separate from entities; use ProblemDetails and typed responses.
- Write xUnit tests for meaningful behavior and edge cases.
```

### 7.4 `.github/instructions/angular.instructions.md`

```md
---
applyTo: "src/library-web/**/*.{ts,html,scss}"
description: "Rules for Angular 22 app code and tests"
---
- Use standalone components, signals, inject(), @if/@for, strict typing.
- Use Angular 22-compatible forms and Vitest; no new NgModules or Karma.
- Cover loading, errors, accessibility and API validation.
```

Check actual repository paths and adjust globs. Keep these as separate physical files.

### 7.5 `.github/agents/api-reviewer.agent.md`

Create a review-only Copilot custom agent with a valid `description` frontmatter. Restrict tools to read/search **only if the current host supports those exact tool identifiers**; otherwise omit the tools field and explicitly prohibit edits. Review auth, input validation, data leakage, status codes, CSRF, CORS, EF queries, cancellation, OpenAPI and tests. Report findings by severity, file and line. Never edit files.

### 7.6 `.github/prompts/new-endpoint.prompt.md`

Create a reusable Copilot prompt with `description` and (when supported) `agent: agent`, asking for an entity's CRUD endpoints, request/response contracts, validation, EF integration, tests and OpenAPI metadata, following existing code style. Avoid hardcoding nonexistent example paths. This is a **Copilot prompt file**, not a universal Codex slash command.

### 7.7 `.github/skills/add-ef-migration/SKILL.md`

Create a task skill with valid frontmatter `name: add-ef-migration` and a clear `description`. Workflow: inspect DbContext/project paths; build; generate a named migration with explicit `--project` and `--startup-project`; review generated code for destructive operations; **stop for approval on data loss**; optionally update **local development** database only with permission; verify startup/tests. Do not assume `dotnet ef` is installed. Keep commands accurate for the generated structure.

### 7.8 `.gitignore`, security and content exclusion

Ignore `bin/`, `obj/`, `.vs/`, `node_modules/`, `dist/`, `.angular/`, local DB files, secrets, `.env`, local overrides and test output. Commit safe examples, never real keys. **`.gitignore` is not a Copilot confidentiality boundary.** Do not rely on undocumented `.copilotignore` for security. Use official GitHub organization/repository content exclusion where supported, secret scanning and secret stores. Verify feature-specific exclusions before relying on them.

## 8. Build, test, integration and CI gates

Use commands appropriate to the actual generated paths. At minimum:

```bash
dotnet --info
dotnet restore
dotnet build --no-restore
dotnet test --no-build
cd src/library-web
npm ci
npm run build
npm test -- --run
```

If Angular CLI scripts differ, inspect `package.json` and use the valid noninteractive test command; document the exact working command. Add lint if configured. For integration tests, use `WebApplicationFactory`, a disposable test database or equivalent isolated fixture, and assert validation, CRUD, 404, errors and authorization where configured. Do not use production data.

Create CI (`.github/workflows/ci.yml`) with supported .NET 10 and Node versions compatible with Angular 22, dependency caching, restore/build/test, Angular build/tests and optional security scanning. Use least-privilege permissions. Avoid CI jobs that require real secrets for a starter template.

## 9. Local run and documentation

`README.md` must include prerequisites (SDK 10, compatible Node LTS, npm, EF CLI if migrations are needed), setup commands, configuration keys, local SQLite path, migration creation/application, API and MVC launch commands, Angular dev server/proxy, endpoints, tests, project architecture, demo security limitations, and troubleshooting.

Use a single documented dev-port convention, for example API `https://localhost:7001`, MVC `https://localhost:7002`, Angular `http://localhost:4200`; confirm actual launch settings and certificates. The proxy's `secure: false` is permitted **only for local development** and must be explained. Prefer HTTPS trust setup to bypassing TLS checks.

## 10. Agent workflow: plan, build, verify, report

### Phase A: Inspect
- Report NEW or EXISTING mode and detected tool versions.
- Identify conflicts and preserve user changes; never reset or clean unrelated work.
- List assumptions and proposed files.

### Phase B: Scaffold
- Create solution/projects, references, packages, EF context, migrations, API/MVC/Angular app and customization files.
- Use CLI templates where possible; inspect generated code before editing.
- Implement one complete Books CRUD slice with shared persistence.

### Phase C: Secure and test
- Add validation, ProblemDetails, anti-forgery, safe configuration and dev-only OpenAPI.
- Add unit, API integration, MVC and Angular tests.
- Run all builds/tests; fix failing checks. Test API and Angular together if the environment permits.

### Phase D: Deliver
Return:
1. File tree and architecture summary.
2. What was implemented and key design decisions.
3. Exact setup/run/build/test commands.
4. Test results with passed/failed/skipped and reasons.
5. Any known limitations, security caveats and follow-up work.
6. List of generated agent files and how to use them in Codex versus GitHub Copilot.

## 11. Definition of done

- [ ] Fresh checkout can restore/build with documented prerequisites.
- [ ] API and MVC use the same SQLite database through EF Core 10.
- [ ] Books CRUD works in API, MVC and Angular; validation/errors are handled.
- [ ] API has correct HTTP semantics, typed contracts, ProblemDetails and dev-only OpenAPI.
- [ ] MVC forms have anti-forgery and dedicated view models.
- [ ] Angular uses version-appropriate modern patterns and accessible UI.
- [ ] Unit/integration/frontend tests exist and have been run or limitations stated.
- [ ] CI, `.editorconfig`, `.gitignore`, README and sample configuration exist.
- [ ] `AGENTS.md`, Copilot instructions, path instructions, reviewer agent, prompt and migration skill exist.
- [ ] No secrets, destructive migrations, unexplained broad refactors or unsupported success claims.

## 12. Copy/paste launch prompts

**For a NEW repository:**

> Read `NET10_FULLSTACK_AGENT_MASTER.md` fully. You are in NEW mode. Implement the complete Library .NET 10 API + MVC + Angular 22 starter described here, including Books CRUD, EF Core 10 SQLite, tests, CI, `AGENTS.md` and all `.github` agent customization files. Plan briefly, then create the files, run builds/tests, fix failures and report evidence. Do not stop after a plan.

**For an EXISTING repository:**

> Read `NET10_FULLSTACK_AGENT_MASTER.md` fully. You are in EXISTING mode. Inspect the repo first, preserve its architecture/contracts/data, identify compatibility risks, then add only missing full-stack features and agent guidance. Do not upgrade frameworks or run destructive migrations without approval. Run relevant checks and report the changed files and results.

**For only a reusable template (without Books demo):**

> Read `NET10_FULLSTACK_AGENT_MASTER.md`. Create a clean reusable template with the same architecture and customization files, but replace Books with a minimal example entity and mark extension points clearly. Keep the solution runnable and tested.

## 13. Reference documentation

- GitHub Copilot repository instructions: https://docs.github.com/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions
- Codex `AGENTS.md`: https://learn.chatgpt.com/docs/agent-configuration/agents-md
- ASP.NET Core 10 OpenAPI: https://learn.microsoft.com/en-us/aspnet/core/fundamentals/openapi/aspnetcore-openapi?view=aspnetcore-10.0
- Angular 22: https://v22.angular.dev/
- Angular 22 release: https://angular.dev/events/v22

> **Source inspiration:** the supplied *GitHub Copilot for.pptx* training deck, particularly its customization-file layout, .NET 10 API/MVC/Angular example, verification workflow and safety guidance. This master brief expands those concepts into an executable implementation specification for coding agents.
