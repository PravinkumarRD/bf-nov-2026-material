# E-Commerce Demo: ASP.NET Core Web API + Angular

This document is a detailed, copy-ready implementation brief for GitHub Copilot. Use it in a fresh repository to build a runnable demo store with a controller-based ASP.NET Core API and Angular frontend. It follows the repository's ask–plan–execute guidance in [README.md](README.md) and the stack defaults in [NET10_FULLSTACK.md](NET10_FULLSTACK.md).

> **Demo scope:** This is a local learning/demo application. It must not collect or store payment card data, connect to a real payment processor, or claim production readiness. Checkout creates an order and marks it `PendingPayment` (or `DemoPayment`) without charging anyone.

## 1. How to ask Copilot to build it

Copy this request into Copilot Chat in a new repository that contains the template's `.github` files and this document:

> Read `README.md`, `.github/copilot-instructions.md`, `.github/prompts/ask-plan-execute.prompt.md`, `.github/prompts/new-web-api.prompt.md`, `.github/prompts/new-angular-app.prompt.md`, `NET10_FULLSTACK.md`, and `ecommerce-example.md` fully. Follow the ask–plan–execute workflow. Build the complete demo e-commerce project described in `ecommerce-example.md` with an ASP.NET Core controller-based Web API and an Angular frontend. Inspect tool versions first, provide a concise plan and file list, then implement the runnable application, database migrations, seed data, tests, and documentation. Run the checks supported by the environment and report exact commands/results. Do not implement real payment processing or store card data.

Copilot should not stop after writing a plan. If important business choices are missing, state safe demo assumptions (listed below) and proceed; ask only if a decision blocks safe implementation.

## 2. Product and technology assumptions

- Application name: **Northstar Store** (rename consistently if desired).
- Backend: ASP.NET Core **controller-based** Web API, .NET 10 / C# 14, nullable reference types enabled.
- Persistence: EF Core 10 with SQLite for local demo use; keep the connection configurable.
- Frontend: Angular 22, standalone components, strict TypeScript, routing, SCSS, and the project's generated test runner.
- API base path: `/api`; local API HTTPS port `7001` where available.
- Angular dev server: `http://localhost:4200`, using an Angular proxy for `/api` to the API.
- Currency: USD for display, but store amounts as integer minor units (`PriceInCents`) to avoid floating-point money arithmetic.
- Authentication: ASP.NET Core Identity with roles and JWT bearer tokens for the API. The first demo admin is configured through environment variables or user-secrets; no password is committed.
- Roles: `Admin`, `Customer`. Admin can manage catalog and review/update orders. Authenticated customers can manage their own cart and orders. Anonymous visitors can browse products.
- No external payment gateway, shipping integration, email service, or production secrets.

Before choosing exact NuGet/npm versions or version-specific APIs, inspect installed tooling and official documentation. Do not upgrade an existing project to satisfy these defaults.

## 3. User stories and demo acceptance criteria

### Visitor

- Browse active products with product image URL, name, category, description, price, and stock indicator.
- Search by product name/description and filter by category and price range.
- Sort by name, price, or newest; paginate results on the server.
- View product details and see a clear out-of-stock state.
- Register, sign in, and sign out.

### Customer

- Add an in-stock product to a cart, change quantity, and remove a cart line.
- See subtotal and item availability. The server recalculates price and stock; never trust totals submitted by Angular.
- Place a demo order with customer name and delivery address. Create an order snapshot with line-item product names/prices and `PendingPayment` status. Do not collect card numbers.
- View order history and order details for their own account only.

### Administrator

- Access admin routes only with the `Admin` role.
- Create, edit, deactivate, and restock products; validate price and stock on the server.
- Filter, sort, and paginate product and order lists.
- View orders and update allowed statuses (for example, `PendingPayment` -> `Processing` -> `Shipped` or `Cancelled`). Validate transitions server-side and record timestamps.
- Bootstrap required roles and a default admin idempotently. Ask for the admin email/username and required roles if not provided. Obtain the initial password through environment variables or user-secrets at first local startup; hash it through Identity and never log it.

### General acceptance criteria

- API returns consistent ProblemDetails for errors; validation failures use validation problem details.
- Authenticated endpoints return `401` when signed out and `403` when signed in without the required role/ownership.
- Customers cannot read or change another customer's cart/order by altering an identifier.
- Product list filtering/sorting/pagination is server-side, bounded, deterministic, and uses allowlisted sort keys.
- Seed data is development-only and idempotent. No card information or real secrets appear in the database, code, logs, or docs.
- A fresh local checkout can be configured, migrated, seeded, run, and tested using documented commands.

## 4. Suggested repository layout

Keep the layout pragmatic and avoid unnecessary abstractions. One suitable option:

```text
NorthstarStore/
  .github/
  README.md
  ecommerce-example.md
  .editorconfig
  .gitignore
  NorthstarStore.slnx                 # or .sln if required by installed SDK
  src/
    NorthstarStore.Api/
      Controllers/
        AuthController.cs
        ProductsController.cs
        CartController.cs
        OrdersController.cs
        AdminProductsController.cs
        AdminOrdersController.cs
      Contracts/
      Authorization/
      Middleware/
      Program.cs
      appsettings.json
      appsettings.Development.json
    NorthstarStore.Domain/
      Entities/
      Enums/
    NorthstarStore.Infrastructure/
      Persistence/
        StoreDbContext.cs
        Configurations/
        Migrations/
      Identity/
      Services/
    northstar-store-web/
      src/app/
        core/
        shared/
        features/
          catalog/
          auth/
          cart/
          orders/
          admin/
  tests/
    NorthstarStore.Api.Tests/
    NorthstarStore.Domain.Tests/
```

Dependency direction: Domain has no project dependency; Infrastructure depends on Domain and contains EF Core/Identity persistence; API depends on Domain and Infrastructure. If the implementation introduces an Application project, keep business use cases there and avoid circular references. Angular communicates with the API over HTTP and never accesses the database directly.

## 5. Data model

Use consistent ID types (GUIDs are suitable for this demo). Configure required fields, sensible maximum lengths, indexes, and relationships explicitly.

### Product

- `Id`
- `Name` (required, bounded length)
- `Slug` (required, unique index)
- `Description` (bounded length)
- `CategoryId`
- `PriceInCents` (non-negative integer)
- `StockQuantity` (non-negative integer)
- `ImageUrl` (optional URL; treat as untrusted display data)
- `IsActive`
- `CreatedUtc`, `UpdatedUtc`

### Category

- `Id`, `Name`, `Slug`, `IsActive`
- Unique slug; products reference category by foreign key.

### Cart and CartItem

- Cart belongs to one Identity user, with a unique user/cart relationship for the active cart.
- Cart item references a product and has a positive quantity.
- Do not persist a trusted cart total. Recompute current prices and verify active status/stock on reads and checkout.

### Order and OrderItem

- Order belongs to a customer Identity user.
- Store order number, status, creation/update timestamps, shipping recipient/address snapshot, and total in minor units.
- Order item stores product ID when available plus immutable product name, unit price in cents, and quantity snapshots.
- Do not make historical order totals depend on mutable product rows.
- Add indexes for customer and created date, and order number uniqueness.

### Identity

- Use ASP.NET Core Identity entities and tables compatible with the chosen key type.
- Seed `Admin` and `Customer` roles idempotently. Create/configure the default admin from safe local configuration only.
- Do not put a password in a migration or committed `appsettings*.json`. Supply a non-secret `.env.example` only if the selected configuration loader is actually installed; otherwise document `dotnet user-secrets` and environment variable names.

## 6. API contracts and endpoint plan

Use `[ApiController]`, route attributes, DTOs, async operations, and `CancellationToken`. Return `ActionResult<T>` or other clear typed results. Keep EF entities out of public JSON contracts. Add API versioning only if the repository already uses it or the scope requires it.

### Authentication

| Method | Route | Access | Behavior |
|---|---|---|---|
| `POST` | `/api/auth/register` | Anonymous | Create Customer account; never allow client-selected roles |
| `POST` | `/api/auth/login` | Anonymous | Validate credentials and issue short-lived demo JWT |
| `GET` | `/api/auth/me` | Authenticated | Return current user profile and roles safe for display |

If refresh tokens are not implemented, state that demo tokens expire and require a new login. Never log bearer tokens. Configure issuer/audience/signing key through secrets/environment; fail startup in non-development environments if secure key configuration is missing. Do not ship a known signing key as a production default.

### Catalog

| Method | Route | Access | Behavior |
|---|---|---|---|
| `GET` | `/api/products?page=1&pageSize=12&search=&category=&minPrice=&maxPrice=&sortBy= newest&sortDirection=desc` | Anonymous | Filter/sort/page active products; response includes items, page, pageSize, totalCount, totalPages |
| `GET` | `/api/products/{idOrSlug}` | Anonymous | Return active product details |
| `GET` | `/api/categories` | Anonymous | Active categories |
| `POST` | `/api/admin/products` | Admin | Create product |
| `PUT` | `/api/admin/products/{id}` | Admin | Update product |
| `PATCH` | `/api/admin/products/{id}/stock` | Admin | Adjust stock with non-negative validation |
| `DELETE` | `/api/admin/products/{id}` | Admin | Prefer deactivate/archive rather than hard delete if referenced by orders |

The example sort key above is `newest` (without a leading space in the actual request). Implement only allowlisted sort keys such as `name`, `price`, and `newest`. Clamp page size to a small maximum (for example, 50), reject or normalize invalid values consistently, and order by a stable secondary key.

### Cart

| Method | Route | Access | Behavior |
|---|---|---|---|
| `GET` | `/api/cart` | Customer | Return own cart with current product availability and calculated subtotal |
| `POST` | `/api/cart/items` | Customer | Add product/quantity or increment existing item |
| `PUT` | `/api/cart/items/{productId}` | Customer | Set quantity; validate stock and active status |
| `DELETE` | `/api/cart/items/{productId}` | Customer | Remove own cart line |

### Orders

| Method | Route | Access | Behavior |
|---|---|---|
| `POST` | `/api/orders` | Customer | Revalidate cart, price, active products, and stock in one transaction; create order snapshots; decrement stock atomically; clear cart; no charge |
| `GET` | `/api/orders` | Customer | Return only current user's paged order history |
| `GET` | `/api/orders/{id}` | Customer | Return own order only; use `404` for inaccessible IDs to avoid confirming another user's data |
| `GET` | `/api/admin/orders` | Admin | Filter/status/search/sort/page all orders |
| `PATCH` | `/api/admin/orders/{id}/status` | Admin | Validate permitted status transitions and record update timestamp |

For SQLite, handle concurrent stock updates carefully and explain the demo's concurrency limit. Use transactions and validate stock immediately before writing. Do not promise robust multi-instance inventory guarantees from a simple local SQLite demo.

## 7. Angular application screens and behavior

Create a standalone Angular application with lazy routes and a shared shell. Use strict types, typed DTOs, `provideRouter`, `provideHttpClient`, and signals/computed state where appropriate. Avoid manual subscriptions unless needed; clean them up correctly.

### Public/customer routes

- `/` or `/products`: searchable, filterable, sortable, paged product catalog.
- `/products/:slug`: product details and add-to-cart action.
- `/register`, `/login`: accessible forms with server validation messages.
- `/cart`: quantity editing, remove item, unavailable/out-of-stock messages, computed subtotal, checkout CTA.
- `/checkout`: delivery details form and clear “demo order, no payment is taken” disclosure.
- `/orders`: current user's order history.
- `/orders/:id`: own order details and status.

### Admin routes

- `/admin/products`: product table/grid with server-side search/filter/sort/page and create/edit/deactivate actions.
- `/admin/products/new`, `/admin/products/:id/edit`: validated product editor.
- `/admin/orders`: status/search filters and paging.
- `/admin/orders/:id`: order detail and permitted status actions.

Use route guards to improve navigation but rely on API authorization as the security boundary. On `401`, clear local auth state and send the user to login with a return URL where safe. Do not place tokens in localStorage by default; for this demo, prefer a documented in-memory token approach or a carefully considered secure cookie/BFF design. If using browser storage is chosen for simplicity, explicitly label the XSS/token risk in demo documentation and never claim it is production-ready. Never put secrets in Angular environment files.

Catalog interactions should use query parameters so search, category, price bounds, sort order, page, and page size can be shared/bookmarked. Debounce free-text search, cancel stale requests using RxJS patterns, and show loading/empty/error states. Keep pagination controls keyboard-accessible and announce result changes accessibly.

## 8. Validation, security, and error handling

- Use server-side validation for every mutation; Angular validation is usability only.
- Apply `[Authorize]`, role/policy attributes, and resource ownership checks at the API. Admin endpoints require the `Admin` role.
- Registration always assigns `Customer` on the server. Never accept role names from public registration requests.
- Use normalized user names/emails, Identity password policy, lockout defaults appropriate for demo, and safe auth error messages.
- Use HTTPS for local API where possible. Allow only the local Angular origin in development CORS; use explicit configured origins, not wildcard credentials.
- JWTs should be short-lived for the demo, use validated issuer/audience/signing key, and avoid sensitive claims. Never place credentials or signing keys in source control.
- Return consistent ProblemDetails and validation errors; do not return exception details or SQL errors to clients.
- For every state-changing request, use the applicable CSRF protection. If using bearer tokens, document the chosen storage threat model; if using cookies, configure antiforgery and secure cookie settings.
- Validate image URLs and render them safely; do not use Angular unsafe HTML bypass APIs.
- Use structured logs without passwords, tokens, addresses, or unnecessary personal data.
- Configure rate limiting for auth endpoints if supported cleanly by the installed framework; document the demo's limits.

## 9. EF Core migration and seed workflow

1. Inspect project paths and installed EF Core tools; identify the DbContext project and API startup project.
2. Build before migration generation.
3. Generate an initial migration with explicit paths, adapting to the actual project names:

   ```bash
   dotnet ef migrations add InitialStoreSchema \
     --project src/NorthstarStore.Infrastructure/NorthstarStore.Infrastructure.csproj \
     --startup-project src/NorthstarStore.Api/NorthstarStore.Api.csproj
   ```

4. Review migration and model snapshot for unintended drops, unsafe defaults, provider issues, and Identity key consistency. Stop and explain if the migration could lose data.
5. Apply only to the local development database after review:

   ```bash
   dotnet ef database update \
     --project src/NorthstarStore.Infrastructure/NorthstarStore.Infrastructure.csproj \
     --startup-project src/NorthstarStore.Api/NorthstarStore.Api.csproj
   ```

6. Seed categories/products and required roles idempotently in Development. Bootstrap the admin from environment/user-secrets input. Avoid an admin password directly in code; document the exact variable names and safe local setup. Do not automatically apply migrations in production.

If project layout or EF CLI differs, inspect and use accurate commands. Never claim the database was migrated unless the command succeeded.

## 10. Configuration and local setup

Document the actual chosen variable names. Example configuration keys (values are placeholders only):

```text
ConnectionStrings__Store=Data Source=northstar-store.dev.db
Jwt__Issuer=NorthstarStore.Local
Jwt__Audience=NorthstarStore.LocalClient
Jwt__SigningKey=<set locally using user-secrets; never commit>
BootstrapAdmin__Email=<admin email>
BootstrapAdmin__Password=<set locally using user-secrets; never commit>
Cors__AllowedOrigins__0=http://localhost:4200
```

Use ASP.NET Core User Secrets for local secrets where possible. A safe example command (adapt to actual project):

```bash
dotnet user-secrets init --project src/NorthstarStore.Api/NorthstarStore.Api.csproj
dotnet user-secrets set "Jwt:SigningKey" "<local-random-value>" --project src/NorthstarStore.Api/NorthstarStore.Api.csproj
dotnet user-secrets set "BootstrapAdmin:Email" "admin@example.test" --project src/NorthstarStore.Api/NorthstarStore.Api.csproj
dotnet user-secrets set "BootstrapAdmin:Password" "<locally-chosen-password>" --project src/NorthstarStore.Api/NorthstarStore.Api.csproj
```

Never copy the placeholder values above as production credentials. For the local-only demo, `example.test` is a reserved test domain.

## 11. Build, test, and run commands

Copilot must inspect generated project files and adjust commands to actual project names/scripts. Typical flow:

```bash
dotnet --info
node --version
npm --version
dotnet restore
dotnet build --no-restore
dotnet test --no-build
```

Angular:

```bash
cd src/northstar-store-web
npm ci
npm run build
npm test -- --run
```

Run the API (terminal 1):

```bash
dotnet run --project src/NorthstarStore.Api/NorthstarStore.Api.csproj
```

Run Angular (terminal 2):

```bash
cd src/northstar-store-web
npm start
```

The API should expose its OpenAPI document only in Development unless the repository deliberately secures it differently. Document the actual API URL and HTTPS development-certificate trust steps. Angular's development proxy should forward `/api` to the actual API port; if local HTTPS certificate trust is a concern, prefer trusting the development certificate rather than disabling TLS checks.

## 12. Tests to include

### .NET

- Domain/unit tests for price/quantity rules and valid order status transitions.
- API integration tests for catalog paging/filter/sort, validation, registration role assignment, unauthorized/forbidden responses, cart ownership, checkout stock validation, order ownership, admin role restrictions, and safe ProblemDetails.
- Use isolated test configuration and a disposable database. Do not use a developer's local database or real credentials.

### Angular

- Catalog query parameter behavior, search/filter/sort/page interactions, and loading/empty/error cases.
- Auth form validation and safe auth state behavior.
- Cart quantity and checkout success/error flows.
- Route guard behavior as UX only; backend authorization tests remain authoritative.
- Admin controls render by role, while tests acknowledge API remains security boundary.

## 13. Implementation phases for Copilot

1. **Inspect and plan:** inspect instructions and tool versions; list assumptions, project paths, ports, and planned files.
2. **Scaffold:** create solution, projects, Angular app, configuration, and local run scripts/docs.
3. **Backend foundation:** domain entities, EF Core context/configuration, Identity, DTOs, validation, auth, ProblemDetails, migrations, and development seeding.
4. **Catalog vertical slice:** anonymous product/category API plus Angular catalog page with server-side filtering, sorting, pagination, and tests.
5. **Customer flow:** auth, cart, checkout/order creation with ownership rules and no payment capture.
6. **Admin flow:** product and order management APIs protected by roles and Angular admin routes/screens.
7. **Verify:** run restore/build/tests, Angular build/tests, inspect migration, and fix failures. Report exact verification evidence and any unavailable checks.

Keep implementation increments reviewable. Do not generate every file in one uninspected burst. Do not leave stub endpoints or placeholder buttons while claiming the demo is complete.

## 14. Definition of done

- Fresh local setup is documented and the API and Angular app start with the documented commands.
- EF Core migration creates the schema; safe development seed data includes products/categories, roles, and configured admin without committed secrets.
- Anonymous catalog, customer authentication/cart/orders, and admin catalog/order flows work end to end.
- API authorization enforces role and ownership boundaries; Angular route guards are treated only as navigation UX.
- Catalog/admin lists perform real server-side pagination, filtering, and allowlisted sorting.
- Checkout validates price and stock server-side, creates immutable order lines, and does not process payment.
- API and Angular tests cover critical happy paths and security/validation failures.
- Build/test results and remaining demo limitations are reported accurately.
