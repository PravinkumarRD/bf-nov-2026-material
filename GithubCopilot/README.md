# GitHub Copilot Full-Stack Application Template

This repository is a reusable set of **GitHub Copilot customization files**. It helps Copilot create a controller-based ASP.NET Core Web API, an ASP.NET Core MVC application, an Angular application, or implement a feature in an existing project. It does not contain those applications itself.

The defaults come from [`NET10_FULLSTACK.md`](NET10_FULLSTACK.md): .NET 10 / C# 14, EF Core 10, and Angular 22 for new work. Treat that brief as a reference, not an instruction to overwrite or upgrade an existing application.

## Included Copilot files

```text
.github/
  copilot-instructions.md          # Repository-wide behavior and engineering guidance
  instructions/
    dotnet.instructions.md         # C#-specific rules
    angular.instructions.md        # Angular-specific rules
  agents/
    fullstack-reviewer.agent.md    # Review-only custom agent
  prompts/
    ask-plan-execute.prompt.md    # Explicit workflow prompt
    new-web-api.prompt.md         # Controller-based API scaffold task
    new-mvc-app.prompt.md         # MVC scaffold task
    new-angular-app.prompt.md     # Angular scaffold task
    add-feature.prompt.md         # Existing application feature task
  skills/
    add-ef-migration/SKILL.md     # Safe EF migration workflow
```

## Step-by-step: use this as a template

1. Create a new GitHub repository from this repository as a template, or copy the `.github` folder and this README into your application repository. Copy `NET10_FULLSTACK.md` too if you want the detailed stack specification available to Copilot in that repository.
2. Open the destination repository in VS Code with GitHub Copilot enabled. The root `.github/copilot-instructions.md` is automatically applied as repository-wide guidance by supported Copilot experiences. Path instructions apply to matching files. Custom agent and prompt availability depends on the Copilot client and its version.
3. Start a Copilot Chat request that names the relevant prompt, such as `new-web-api.prompt.md`, `new-mvc-app.prompt.md`, `new-angular-app.prompt.md`, or `add-feature.prompt.md`. You can also open the prompt file from the prompt picker if your client exposes prompt files. Prompt support and invocation syntax differ across clients, so if the picker does not show it, paste the prompt's content into Chat.
4. Give Copilot the application name, purpose, domain entities, persistence choice, authentication needs, and any required API routes or UI workflows. For a full MVC app, specify the default admin username/email, required roles, and how the first credential should be provisioned. The prompt directs Copilot to inspect the repository, propose a short plan, and then implement the request.
5. Review the plan and the edits in the diff. In an existing project, verify that Copilot followed the installed framework versions and preserved existing contracts and data.
6. Ask Copilot to run the build and relevant tests. Confirm the commands and results in the chat; review generated migrations before applying them.
7. Use the `Full Stack Reviewer` custom agent for a separate read-only review when supported. It reports findings; it does not edit files.

## Ask, plan, execute workflow

Use `.github/prompts/ask-plan-execute.prompt.md` for any development task. The intended cycle is:

1. **Ask and inspect:** Copilot inspects context and asks only questions that block a safe or correct implementation. For routine choices it states assumptions.
2. **Plan:** Copilot lists concise steps, files/layers, and verification checks.
3. **Execute:** Copilot implements the requested scope instead of stopping after planning, while preserving existing architecture and behavior.
4. **Verify and report:** Copilot runs available checks and reports exact commands, results, and anything it could not verify.

For a feature, a useful request is: “Use the ask-plan-execute workflow to add [feature]. Inspect the existing code first, preserve its conventions, implement the complete vertical slice, add focused tests, and report verification results.”

## Default stack and guardrails

- For a **new** project, prefer the stack in `NET10_FULLSTACK.md` when installed tooling supports it. Confirm SDK and CLI versions before selecting templates or packages.
- For an **existing** project, preserve its current versions and architecture. Do not perform broad upgrades as part of feature work.
- API work uses controllers when the user asks for a controller-based API; do not substitute Minimal APIs.
- MVC form posts use dedicated view models and anti-forgery validation.
- The full MVC scaffold prompt includes Areas, ASP.NET Core Identity authentication, authorization policies and role checks, initial admin/role bootstrap through EF Core migrations and idempotent seeding, and AJAX list pagination/sorting/filtering. It asks for admin details and credential provisioning when unspecified; never put a real password in committed files or migration source.
- Angular code follows the installed version; new Angular 22 code uses standalone components and built-in control flow.
- Never add real secrets, claim unrun checks passed, or silently apply destructive migrations. The migration skill documents the safe workflow.

## What this template does not provide

It provides Copilot guidance and reusable task prompts. It does not install Copilot, guarantee that every client supports every customization feature, or create/build the requested app until you invoke Copilot in the destination project. `.gitignore` is not a security or Copilot context-exclusion mechanism; use GitHub's supported repository/organization content exclusion and secret-scanning controls where needed.
