---
description: Create a controller-based ASP.NET Core Web API in this repository
---

Create a controller-based ASP.NET Core Web API in the current repository.

First inspect the repository, installed .NET SDKs, existing projects, instructions, tests, and conventions. Decide whether this is a new application or an existing one. If an application already exists, preserve it and add only the requested missing API capability. State a concise plan and file-change list before editing.

For a new application, use the .NET 10 / C# 14 defaults in the repository instructions when the SDK is available. Create a maintainable structure with controllers, request/response contracts, validation, dependency injection, configuration, OpenAPI, ProblemDetails, and persistence only when required. Keep DTOs separate from EF entities, use async APIs and cancellation tokens, and include focused tests and setup documentation.

Do not invent package versions or use Minimal APIs for this controller-based request. Verify version-specific APIs against official documentation. Never add secrets or silently apply destructive migrations. Implement the requested application, run appropriate builds/tests, and report the exact results and limitations.
