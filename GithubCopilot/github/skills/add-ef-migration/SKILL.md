---
name: add-ef-migration
description: Create and review an Entity Framework Core migration using the repository's existing DbContext and project layout. Use when a requested data model change requires a migration.
---

# Add an EF Core migration

1. Inspect the solution, target framework, EF Core package versions, `DbContext`, design-time factory, migration history, and startup configuration. Identify the actual infrastructure and startup project paths; do not assume their names.
2. Confirm the requested model change and inspect existing migration conventions. Do not modify existing migrations to hide a schema change.
3. Build the relevant projects before generating the migration. Check whether `dotnet ef` is installed and compatible. If not, report the exact setup needed rather than assuming the tool exists.
4. Generate a clearly named migration with explicit project paths, adapting the following pattern to the inspected repository:

   ```bash
   dotnet ef migrations add DescriptiveChange --project path/to/Infrastructure.csproj --startup-project path/to/Api.csproj
   ```

5. Review the generated migration and model snapshot. Look for dropped/renamed columns or tables, data truncation, unsafe defaults, and provider-specific assumptions. If data loss or an uncertain transformation is present, stop and explain the impact; do not apply it.
6. Only update a local development database if the user asked for it or explicitly approves it. Never target production or use production credentials. Prefer reviewing a generated SQL script before applying a migration.
7. Build and run relevant tests. Report the migration file, commands run, results, and any remaining manual data/backfill steps.

Never delete migration history, reset a database, or apply a destructive migration without explicit approval.
