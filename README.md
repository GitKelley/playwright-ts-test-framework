# Playwright + TypeScript Test Framework

[![CI](https://github.com/GitKelley/playwright-ts-test-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/GitKelley/playwright-ts-test-framework/actions/workflows/ci.yml)
[![Playwright](https://img.shields.io/badge/tested%20with-Playwright-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A production-style **SDET reference framework** that covers **API and UI**
automation from a single, well-structured TypeScript codebase. It runs against
**public demo services**, so anyone can clone it and watch the full suite go
green with zero setup, accounts, or secrets.

- **API under test:** [restful-booker](https://restful-booker.herokuapp.com) - token auth + booking CRUD
- **UI under test:** [Sauce Demo](https://www.saucedemo.com) - login + storefront

> A clean-room sample built to demonstrate architecture and engineering
> practices. It contains no proprietary code, data, or credentials.

---

## Why this project

It is one thing to write a few tests; it is another to design a framework a team
can build on. This repo demonstrates the latter:

- A layered architecture that separates **transport, data, intent, and assertions**.
- **Type safety end to end** - typed API clients and DTOs, with `tsc` as a CI gate.
- The patterns that matter in real engagements: **page objects, token auth,
  fixtures, data-driven cases, retries, multi-environment config, and CI**.
- Tests that read like **specifications of behavior**, not scripts.

## Tech stack

| Area            | Choice                                                  |
| --------------- | ------------------------------------------------------- |
| Test runner     | Playwright Test                                         |
| Language        | TypeScript (strict)                                     |
| API testing     | Playwright `APIRequestContext` + typed clients          |
| UI testing      | Playwright + Page Object Model                           |
| Reporting       | HTML, JUnit, JSON; video + trace on failure/retry       |
| Quality gates   | ESLint (typescript-eslint), `tsc --noEmit`              |
| CI              | GitHub Actions                                           |

## Highlights

- **Page Object Model** (`src/pages`) keeps locators and intent out of specs.
- **Typed API clients** (`src/api/clients`) over a shared `BaseClient`.
- **Token authentication** with caching (`auth-client.ts`), modeling an OAuth2-style flow.
- **Factories + JSON fixtures** for readable, varied test data.
- **Data-driven tests** - one definition, many cases (API and UI).
- **Resilience** - linear-backoff retry for cold-starting demo services.
- **Multi-environment config** (`local` / `staging` / `prod`) via `ENVIRONMENT`.
- **Standalone API status audit** reporting actual-vs-expected HTTP codes.

## Quick start

```bash
npm install
npx playwright install --with-deps chromium

# optional: customize environment
cp .env.example .env
```

## Running tests

```bash
npm test             # all suites (api + ui)
npm run test:api     # API suite only
npm run test:ui      # UI suite only
npm run test:headed  # UI suite, headed
npm run test:ui-mode # Playwright UI mode (time-travel debugging)
npm run report       # open the last HTML report
npm run audit:api    # standalone API status audit
```

### Quality gates

```bash
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
```

## What's covered

**API** (`tests/api`)
- Health check (`GET /ping` -> 201)
- Authentication: valid token issuance and rejection of bad credentials
- Full booking **CRUD lifecycle** (create -> read -> update -> delete -> verify 404)
- Authorization: update rejected without a valid token (403)
- **Data-driven** booking creation across boundary inputs

**UI** (`tests/ui`)
- Successful login for the standard user
- **Data-driven** negative login cases (locked-out, bad password, empty field)
- Inventory: catalog rendering, add-to-cart badge, and A-Z sort verification

## Project structure

```
src/
  config/      Environment resolution + .env loading
  api/
    clients/   Typed API clients (base, auth, booking)
    factories/ Test-data builders
    types/     Response/DTO interfaces
    utils/     Retry helper
  pages/       Page objects (base, login, inventory)
  utils/       Shared test helpers
tests/
  api/         API specs (+ JSON fixtures)
  ui/          UI specs
scripts/       Standalone tooling (API status audit)
.github/       CI workflow
docs/          Architecture reference
```

See [`docs/FRAMEWORK_REFERENCE.md`](docs/FRAMEWORK_REFERENCE.md) for a full
architecture walkthrough.

## Continuous integration

Every push and pull request runs lint, typecheck, the full Playwright suite, and
uploads the HTML report as a build artifact. See
[`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Design principles

1. **Separation of concerns** - transport, data, intent, and assertions are distinct.
2. **Type safety end to end** - responses are typed; the build fails on type errors.
3. **Readable specs** - a test should describe behavior, not mechanics.
4. **Zero-setup reproducibility** - public targets, no secrets, runs anywhere.

## License

[MIT](LICENSE) (c) John C. Kelley
