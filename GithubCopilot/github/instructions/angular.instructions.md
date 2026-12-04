---
applyTo: "**/*.{ts,html,scss}"
description: "Angular application and test guidance"
---
- Inspect the installed Angular version and project configuration; do not assume a particular CLI or form API.
- For new Angular 22 code, use standalone components, strict typing, inject(), signals where useful, and built-in @if/@for control flow.
- Follow the project's routing, forms, styling, and test conventions; do not introduce NgModules, Karma, or a second state-management library into a new feature without a clear reason.
- Keep API calls in typed services and keep API base URLs configurable.
- Include loading, empty, and error states where relevant; use semantic HTML, accessible labels, keyboard support, and responsive styling.
- Add focused component/service tests with the test runner configured in the project.
