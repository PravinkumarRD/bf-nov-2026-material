# Repository instructions for GitHub Copilot

This repository is a **Copilot configuration template**, not an application implementation. Use its prompts and instructions to create or extend a .NET / Angular application in the repository where these files are installed.

## Workflow: ask, plan, execute

For each request, follow the phases in order:

1. **Ask / inspect:** identify whether this is a new application or an existing one. Read the relevant source, project files, tests, README, and applicable instructions. Ask only for decisions that materially affect behavior, security, compatibility, or data safety. State reasonable assumptions for routine choices.
2. **Plan:** summarize the approach, affected files, dependencies, and verification steps before editing. For a small change, keep the plan brief.
3. **Execute:** implement the approved scope in small, coherent changes. Preserve existing architecture, APIs, routes, data, and conventions. Do not stop after producing a plan when implementation was requested.
4. **Verify and report:** run relevant build and test commands when available; report exactly what ran and its result. Never claim a check passed if it was not run.

## Supported application types

- **Controller-based Web API:** ASP.NET Core controllers, API DTOs, validation, HTTP status semantics, ProblemDetails, OpenAPI, async calls, and cancellation tokens.
- **MVC application:** ASP.NET Core MVC controllers, strongly typed view models, Razor views, validation, anti-forgery on form posts, and Post/Redirect/Get.
- **Angular application:** standalone components, strict TypeScript, routing, typed HTTP services, accessible responsive UI, and the testing framework configured by the Angular project.
- **Feature addition:** first inspect and follow the existing architecture and installed framework versions. Prefer minimal additive changes over broad refactors or upgrades.

When starting fresh and no choice is specified, use the stack in `../NET10_FULLSTACK.md` when available: .NET 10 / C# 14, EF Core 10 with SQLite for local development, and Angular 22. Check installed SDK/CLI versions and official documentation before relying on version-sensitive APIs or package versions. Do not impose these versions on an existing application.

For a full MVC application, include MVC Areas, authentication, authorization policies, role-based access control (RBAC), an explicit default-admin setup, and AJAX pagination/sorting/filtering on applicable list screens. Ask for the admin username/email, required roles, and initial credential provisioning method if unspecified. Never put a real password in source, a migration, or committed seed data. Prefer one-time setup or environment/user-secrets configuration for the initial credential; use Identity password hashing. Create Identity schema with EF Core migrations and bootstrap roles/admin idempotently. Review migrations for destructive operations; do not apply them to production automatically. AJAX list queries must be authorized, use server-side paging/filtering, allowlisted sort fields, and preserve CSRF protection for mutations.

## Engineering and safety

- Keep domain/application/data-access/UI boundaries consistent with the host repository. Avoid unnecessary layers and generic repositories.
- Keep HTTP contracts separate from persistence entities. Validate at the server boundary and enforce domain invariants independently of client-side validation.
- Use async I/O, pass cancellation tokens through request paths, and avoid N+1 queries. Do not expose stack traces, SQL details, credentials, or secrets.
- Never commit real secrets. Use configuration providers and safe example files. `.gitignore` is not a confidentiality boundary.
- Preserve existing data and migrations. Review generated migrations for destructive changes; stop for explicit approval before data loss, destructive database commands, production changes, deployment, authentication redesign, or costly dependencies.
- Do not claim production security for a demo without authentication/authorization and deployment controls appropriate to its requirements.

## Verification

Discover commands from the actual solution, project files, and package scripts. For a new .NET/Angular application, typical checks are `dotnet build`, `dotnet test`, and in the Angular folder `npm run build` plus the configured noninteractive test command. Report unavailable tooling and exact follow-up commands instead of implying success.

Use the reusable prompts under `.github/prompts/` for explicit project and feature tasks. The custom reviewer under `.github/agents/` is review-only.
