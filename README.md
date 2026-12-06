# Playwright + TypeScript Test Framework

UI and API automation framework for [Sauce Demo](https://www.saucedemo.com) and [DummyJSON](https://dummyjson.com), written in TypeScript with Playwright Test.

The code is organised the way a real project is: page objects, reusable components, custom fixtures, a login performed once per run, API checks, and network mocking.

## What it demonstrates

| Area | Where |
|---|---|
| Page Object Model | `pages/BasePage.ts`, `pages/LoginPage.ts`, `pages/InventoryPage.ts` |
| Component objects (composition, not inheritance) | `components/Header.ts` |
| Custom fixtures | `fixtures/base.ts` |
| Log in once, reuse the session | `tests/auth.setup.ts` + `storageState` |
| API testing with Playwright's request context | `tests/api.spec.ts` |
| Network mocking and failure simulation | `tests/network.spec.ts`, `tests/network2.spec.ts` |
| Typed configuration, environment driven | `playwright.config.ts`, `.env` |

## Tech stack

| Tool | Version | Purpose |
|---|---|---|
| Playwright Test | 1.65 | Test runner, browser automation, API requests |
| TypeScript | 7.0 | Types for page objects and fixtures |
| Node.js | 18+ | Runtime |
| dotenv | 18 | Environment variables from `.env` |
| HTML Reporter | built in | Readable results after a run |

## Project structure

```
playwright-ts/
├── components/
│   └── Header.ts            # cart badge, menu, logout — shared across pages
├── data/
│   └── users.ts             # test users (standard, locked out, problem)
├── fixtures/
│   └── base.ts              # custom test fixture: loggedInPage, page objects
├── pages/
│   ├── BasePage.ts          # shared behaviour for every page object
│   ├── LoginPage.ts         # login form locators and actions
│   └── InventoryPage.ts     # product list, add to cart, header component
├── tests/
│   ├── auth.setup.ts        # logs in once, saves storageState
│   ├── login.spec.ts        # valid, locked out, empty credentials
│   ├── inventory.spec.ts    # product count, cart badge, logout
│   ├── inventory-pom.spec.ts# same flow, written with page objects
│   ├── checkout.spec.ts     # buy two products end to end
│   ├── fixture.spec.ts      # fixture reuse and per-test isolation
│   ├── api.spec.ts          # GET, POST, 404 against DummyJSON
│   ├── network.spec.ts      # page survives blocked images
│   └── network2.spec.ts     # asserts the login API response
├── .env.example             # required variables, safe to commit
├── playwright.config.ts     # projects, baseURL, retries, artifacts
└── tsconfig.json            # strict TypeScript, no emit
```

## Getting started

Requirements: Node.js 18 or newer.

```bash
git clone https://github.com/Shenoygithub/playwright-ts-testing.git
cd playwright-ts-testing
npm install
npx playwright install chromium
```

Create your local environment file (Windows):

```bash
copy .env.example .env
```

On macOS or Linux:

```bash
cp .env.example .env
```

## Running the tests

| Command | What it does |
|---|---|
| `npm test` | Runs the full suite, headless |
| `npm run test:headed` | Same, with a visible browser |
| `npm run test:ui` | Opens Playwright's interactive UI mode |
| `npm run report` | Opens the last HTML report |
| `npm run typecheck` | `tsc --noEmit`, no browser needed |
| `npm run codegen` | Records actions into generated code |

Run a single file or a single test:

```bash
npx playwright test tests/login.spec.ts
npx playwright test -g "backpack"
npx playwright test --project=chromium
```

## How the login is handled

Logging in before every test is slow and noisy. Instead:

1. The `setup` project runs `tests/auth.setup.ts` once.
2. It logs in as `standard_user` and saves cookies to `playwright/.auth/user.json`.
3. The `chromium` project depends on `setup` and loads that file as `storageState`.
4. Every test starts already logged in — `loggedInPage` only has to open `/inventory.html`.

That file is listed in `.gitignore`. Sessions must never be committed.

## Test coverage

| Suite | File | Checks |
|---|---|---|
| Authentication | `login.spec.ts` | Valid user, locked-out user, empty credentials |
| Inventory | `inventory.spec.ts` | Six products render, cart badge updates, logout works |
| Page objects | `inventory-pom.spec.ts` | Same journey driven through `InventoryPage` |
| Fixtures | `fixture.spec.ts` | `loggedInPage` reuse, fresh cart per test |
| Cart and checkout | `checkout.spec.ts` | Two products through to the cart total |
| API | `api.spec.ts` | List, single item, create, 404 on unknown id |
| Network | `network.spec.ts`, `network2.spec.ts` | Blocked images, login API response assertion |

## Design decisions

- **Page objects return locators, tests assert.** No `expect` inside a page object, so a failure always points at the test that broke.
- **The header is a component, not a parent class.** `InventoryPage` *has* a `Header`, it doesn't *extend* one. Logout lives in one file and is reused.
- **Fixtures over `beforeEach`.** A test asks for `loggedInPage` only when it needs it, and Playwright cleans up afterwards.
- **Retries only in CI.** `retries: process.env.CI ? 2 : 0` — locally a failure is a failure, so flakiness shows up immediately.
- **Artifacts on failure only.** Screenshots and video are kept when a test fails, traces on the first retry, so runs stay fast.

## Roadmap

- [ ] GitHub Actions workflow on every push and pull request
- [ ] Upload the HTML report and traces as build artifacts
- [ ] Shard the suite across parallel CI jobs
- [ ] Accessibility checks with `@axe-core/playwright`
- [ ] API response schema validation

## Author

[@Shenoygithub](https://github.com/Shenoygithub)
