---
applyTo: "**/*.cs"
description: "C# guidance for ASP.NET Core API and MVC code"
---
- Inspect the target project's SDK, target framework, nullable settings, and conventions before editing.
- Prefer nullable-safe code, dependency injection, async I/O, and CancellationToken propagation.
- Keep API request/response DTOs and MVC view models separate from EF Core entities.
- Validate input at the boundary; use ProblemDetails for API errors and anti-forgery validation for MVC form posts.
- Use explicit HTTP status semantics, authorization policies where configured, and safe structured logging.
- Add or update focused tests for meaningful behavior and edge cases using the repository's existing test framework.
- Preserve existing public contracts, database schema, and migrations unless the task explicitly authorizes a change.
