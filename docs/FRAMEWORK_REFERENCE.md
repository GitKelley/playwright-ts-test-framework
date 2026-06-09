# Framework Reference

An architecture walkthrough of how the pieces fit together and the reasoning
behind them.

## Layers

### 1. Configuration (src/config)

- `load-env.ts` - loads a local `.env` when present, no-ops in CI (where the
  pipeline injects variables). Idempotent and safe to import anywhere.
- `environment.ts` - resolves the active environment (local / staging / prod)
  from the `ENVIRONMENT` variable and exposes a single typed `config` object.
  Explicit `*_BASE_URL` env vars override the per-environment defaults, which is
  how CI/CD or ad-hoc runs point the suite at a different tier.

This mirrors a real multi-tier setup (TST / PPD / PROD) without leaking any
internal infrastructure.

### 2. API clients (src/api)

- `clients/base-client.ts` - wraps Playwright's `APIRequestContext`, centralises
  the base URL, default headers, token handling, and a content-type-aware JSON
  parser so malformed responses fail loudly.
- `clients/auth-client.ts` - performs the token exchange and caches the token
  for the lifetime of the instance (analogous to an OAuth2 client-credentials
  flow).
- `clients/booking-client.ts` - typed methods for the `/booking` resource.
  Returns raw `APIResponse` for status-code assertions and parsed objects for
  data assertions, letting each test assert at the right level.
- `factories/booking-factory.ts` - builds valid payloads with overridable
  defaults, keeping specs readable.
- `utils/retry.ts` - linear-backoff retry, important for the public demo API
  which cold-starts and intermittently 5xx's on the first request.

### 3. Page objects (src/pages)

Classic Page Object Model. `base-page.ts` holds the `Page` handle and shared
navigation; `login-page.ts` and `inventory-page.ts` expose intent-revealing
methods (`login()`, `addItemToCart()`, `sortBy()`) and keep all locators in one
place so UI changes touch a single file.

### 4. Tests (tests)

- `tests/api` - health, authentication (positive + negative), full CRUD
  lifecycle, and a data-driven creation matrix. JSON fixtures live alongside.
- `tests/ui` - login (positive + data-driven negative cases) and inventory
  (catalog, cart, sorting).

### 5. Tooling & CI

- `scripts/api-status-audit.ts` - standalone actual-vs-expected status report,
  the pattern used to flag endpoints returning non-standard HTTP codes.
- `.github/workflows/ci.yml` - lint, typecheck, install browsers, run tests, and
  upload the HTML report as an artifact.

## Reporting & debuggability

Configured in `playwright.config.ts`:

- HTML, JUnit, and JSON reporters (CI consumes JUnit/JSON; humans use HTML).
- `screenshot: only-on-failure`, `video: retain-on-failure`,
  `trace: on-first-retry` - enough signal to diagnose a failure without paying
  the cost on green runs.

## Design principles

1. Separation of concerns - transport (clients), data (factories/fixtures),
   intent (page objects), and assertions (specs) are distinct.
2. Type safety end to end - responses are typed; `tsc --noEmit` is a gate.
3. Readable specs - a test should read like a description of behavior.
4. Zero-setup reproducibility - public targets, no secrets, runs anywhere.
