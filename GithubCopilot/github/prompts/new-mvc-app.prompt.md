---
description: Create an ASP.NET Core MVC application in this repository
---

Create a full-featured ASP.NET Core MVC application with Razor views in the current repository. Include MVC Areas, authentication, authorization, role-based access control (RBAC), and AJAX-powered pagination, sorting, and filtering for applicable list screens.

Inspect existing files, SDKs, instructions, solution structure, and conventions first. Determine whether this is a new application or an existing one, state a concise plan and affected files, then implement the requested scope. For a new app, use .NET 10 / C# 14 defaults when available; do not upgrade an existing app without explicit direction.

Use MVC controllers organized into Areas, strongly typed view models, Razor views, server-side validation, anti-forgery validation on form POSTs and AJAX mutations, and Post/Redirect/Get where appropriate. Implement authentication and authorization with ASP.NET Core Identity unless the repository already has a compatible auth system. Define explicit policies and role requirements; protect controller/action boundaries and never rely on hiding UI controls as authorization.

For list screens, use server-side pagination, allowlisted sorting, and filtering through AJAX calls. Preserve query state in the URL where practical, return a partial view or documented JSON contract, and provide loading, empty, error, and validation states. Ensure requests are authenticated and authorized as required and protect state-changing requests against CSRF.

Before implementing initial administrator bootstrap, ask for the admin username/email, required roles, and credential provisioning preference if missing. Never store a real password in source, a migration, or committed seed data. Prefer a one-time setup flow or an environment/user-secrets supplied initial credential; hash credentials using Identity. Add Identity schema with EF Core migrations and seed roles/admin idempotently as appropriate. Review migrations for data-loss operations and stop for approval before applying destructive changes. Never update a production database automatically.

Keep persistence behind appropriate services/application code and avoid binding EF entities directly from user input. Include focused tests for auth/role boundaries, list query behavior, and relevant flows, plus setup/run documentation. Preserve existing routes, data, and business logic. Verify with the repository's actual build and test commands and report exact results. Never add secrets or apply migrations silently.
