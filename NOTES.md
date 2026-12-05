# Playwright Notes

> Personal notes from Week 1 of the 30-day plan.
> Project: `playwright-ts` · Target app: https://www.saucedemo.com

---

## 1. The basics

| Term | Meaning |
|---|---|
| `test()` | one test case |
| `page` | the browser tab Playwright controls |
| **locator** | a *search instruction*, not the element itself |
| `expect()` | the assertion — decides **pass or fail** |
| `await` | wait for this step to finish before the next |

**The core rule:** actions (`click`, `fill`) prove nothing. Only assertions do.

```ts
await page.getByRole('button', { name: 'Login' }).click();   // does something
await expect(page.getByText('Products', { exact: true })).toBeVisible(); // PROVES something
```

---

## 2. Locators

### Preference ladder (top = best)

1. `getByRole('button', { name: 'Login' })`
2. `getByLabel('Password')`
3. `getByPlaceholder('Username')`
4. `getByText('Products', { exact: true })`
5. `getByTestId('...')` (only if the app uses `data-testid`)
6. CSS — `.inventory_item`
7. XPath — last resort, avoid

### Chaining and filtering

```ts
// find a product card, then the button inside it
page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack' })
    .getByRole('button', { name: 'Add to cart' })
```

Pattern: **start broad → filter down → then act**

### Strict mode violation

```
Error: strict mode violation: getByRole('button') resolved to 20 elements
```

**Meaning:** the locator matched more than one element, and Playwright refuses to guess.

**Fixes:**
- make the locator specific → `{ name: 'Login' }` ✅
- narrow with `.filter({ hasText: ... })` ✅
- `.first()` / `.nth(0)` — only when any match is fine
- ❌ never `force: true`

### Sauce Demo facts (verified, not guessed)

| Thing | Locator |
|---|---|
| Username / Password | `getByPlaceholder('Username')` / `getByPlaceholder('Password')` |
| Login button | `getByRole('button', { name: 'Login' })` |
| "Products" title | `getByText('Products', { exact: true })` — it's a `<span>`, **not** a heading |
| Product cards | `.inventory_item` (6 of them) |
| Add to cart | inside the card: `getByRole('button', { name: 'Add to cart' })` |
| Cart link | `.shopping_cart_link` |
| Cart badge | `.shopping_cart_badge` |
| Cart items | `.cart_item` |
| Sort dropdown | `.product_sort_container` (values: `az`, `za`, `lohi`, `hilo`) |
| Checkout form | `getByPlaceholder('First Name')` / `'Last Name'` / `'Zip/Postal Code'` (no labels!) |
| Success message | `.complete-header` → `Thank you for your order!` |

---

## 3. Assertions

| Assertion | Use when | Example |
|---|---|---|
| `toBeVisible()` | is this one element there? | `expect(page.getByText('Products')).toBeVisible()` |
| `toHaveText('2')` | one element showing **exactly** this text | `expect(page.locator('.shopping_cart_link')).toHaveText('2')` |
| `toHaveCount(2)` | **how many** elements matched | `expect(page.locator('.cart_item')).toHaveCount(2)` |
| `toContainText('...')` | text is **somewhere inside** a big block | `toContainText('Backpack')` |
| `toHaveURL(/cart/)` | page navigation | — |

### ❌ Never do this

```ts
await expect(page.getByText('Products')).toBeTruthy();   // ALWAYS passes
```

`getByText()` returns a **locator object**, and an object is always truthy.
It never looks at the page. It's a fake assertion.

### Web-first assertions

They **retry** until they pass or time out (5s default). That's why a slow page doesn't break the test.

---

## 4. Waits and flakiness

- **Flaky** = passes/fails on the same code. Cause: acting before the page is ready.
- Playwright **auto-waits**: element attached → visible → stable → enabled → not covered.
- Assertions retry automatically.
- ❌ `waitForTimeout(3000)` — waits a clock, not a condition.

**Rule:** wait for a **condition**, never for a **clock**.

**Interview answer:**
> "I don't write waits. Playwright auto-waits for elements to be actionable, and web-first assertions retry until they pass or time out. Fixed sleeps either waste time or still fail on a slow run."

### Flaky playbook (5 causes → 5 fixes)

| Cause | Looks like | Fix |
|---|---|---|
| Timing / sleep | "wait 3s" — sometimes not enough | wait for a **condition**: web-first assertion or `expect.poll` |
| Shared state | test B needs what test A did | fresh context per test; `beforeEach` reset |
| Weak locator | "the 3rd button" | role/text locator, narrow with `filter()` |
| Duplicate test data | two tests use the same record | unique data per test |
| Slow environment | green local, red in CI | raise timeouts — never add sleeps |

**Detector:** `npx playwright test --repeat-each=3 --workers=4`
Runs everything 3× in parallel. Fails only sometimes = flaky.

**Real example from this repo (`tests/network.spec.ts`):**
asserted `blocked > 0` before the images finished loading → passed alone, failed under 4 workers. Printed `Received: 0`. Fix: `await expect.poll(() => blocked).toBeGreaterThan(0)`.

### `expect.poll` — when the value is not a locator

```ts
await expect.poll(() => blocked).toBeGreaterThan(0);
```

Re-runs the function every ~100ms until it passes or times out.
Use it for **your own variables**. For DOM, use web-first assertions (`toBeVisible`, `toHaveCount`).

### Retries — painkiller, not a cure

```ts
retries: process.env.CI ? 2 : 0,
```

- **Off locally** → you see the failure immediately, and a broken test doesn't take 3× longer to fail.
- **On in CI** → absorbs genuine infrastructure noise.
- A test that fails then passes is reported as **flaky**, not passed. Treat every "flaky" as a bug to investigate.

**Interview answer:**
> "Retries are a safety net for infrastructure noise, not a fix for flaky code. I keep them off locally so failures stay visible, enable 2 in CI, and investigate every flaky result instead of ignoring it."

---

## 5. Hooks

| Hook | Runs | Use for |
|---|---|---|
| `beforeEach` | before **every** test | login / open page |
| `afterEach` | after every test | cleanup |
| `beforeAll` | **once** per block | expensive setup (create user via API) |
| `afterAll` | once per block | teardown (delete that user) |

**3 tests + `beforeEach` = 3 runs.** Each test gets a fresh browser, so login is redone every time.

**Gotcha:** `page` is **not available** in `beforeAll` — there's no tab yet. Use `browser` there instead.

---

## 6. Structure

```ts
import { test, expect } from '@playwright/test';

test.describe('Login', () => {          // group + scope + report name
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('valid user can log in', { tag: '@smoke' }, async ({ page }) => {
    // ...
  });
});
```

- Report shows `Login › valid user can log in` — that's `describe`.
- One file = one feature (`login.spec.ts`, `inventory.spec.ts`, `checkout.spec.ts`).
- If two tests repeat the same setup lines, that's `beforeEach`.

### Why failed-login tests need a separate block

A `beforeEach` that logs in as `standard_user` makes it impossible to test a **failed** login.
So:

```
describe('Login')      → beforeEach only does goto('/')
describe('Inventory')  → beforeEach does goto('/') + login
```

---

## 7. Config (`playwright.config.ts`)

| Setting | Meaning |
|---|---|
| `testDir` | where tests live (`./tests`) |
| `use.baseURL` | lets tests use `page.goto('/')` |
| `projects` | browsers — 1 test × 3 browsers = 3 results |
| `retries` | retry failures (2 on CI, 0 locally) |
| `workers` | how many tests run at once |
| `forbidOnly` | fail CI if `test.only` is committed |
| `reporter` | `html` → `npx playwright show-report` |
| `use.trace` / `screenshot` / `video` | debugging evidence on failure |

**Nesting rule:**
- top-level `use` → shared by all browsers
- `projects[].use` → one specific browser
- `projects[]` accepts **only** `{ name, use }` objects

**Reading the ternary:**
```ts
retries: process.env.CI ? 2 : 0,   // on CI → 2, locally → 0
```

---

## 8. CLI

```bash
npx playwright test                              # all tests, all browsers
npx playwright test --project=chromium           # one browser
npx playwright test --headed                     # see the browser
npx playwright test --ui                         # interactive debug + time travel
npx playwright test -g login                     # filter by test TITLE (not file)
npx playwright test --grep @smoke                # filter by tag
npx playwright test --list                       # list tests without running
npx playwright show-report                       # open the HTML report
npx playwright codegen https://saucedemo.com     # record clicks → code
```

`--headed` = watch. `--ui` = step through, time-travel, inspect network/console, re-run on save.

**Windows gotcha:** `-g "log in"` can break because the shell splits on the space. Use `-g login`.

---

## 9. Debugging a failure

Read the error **bottom-up**:

```
Error: expect(locator).toBeVisible() failed   ← which assertion
Locator:  getByText('Products')               ← what it looked for
Timeout:  5000ms / element(s) not found       ← waited 5s, never found it
> 17 |  await expect(...)                     ← exact line
Error Context: test-results/.../error-context.md  ← page snapshot at failure
```

**Key insight:** a failed login test fails at the **assertion**, not the click. The click succeeded even with a wrong password — only the assertion caught it.

---

## 10. Lessons learned the hard way

1. **"No tests found"** → the `test(...)` declaration is missing, commented out, or has a syntax error above it.
2. `/*` comments out **everything** until `*/` — don't use it to "disable" half a test.
3. CSS classes need a **dot**: `.shopping_cart_link`, not `shopping_cart_link`.
4. **Verify the DOM, don't guess.** "Products" is a `<span>`, not a heading.
5. `toHaveText` vs `toHaveCount` — match the assertion to what the locator finds.
6. Action first, then assert. Asserting before the action proves nothing.
7. Put a `use:` block at **top level**, not inside the `projects` array.

---

## 11. Progress

- [x] Day 1 — first test
- [x] Day 2 — config + CLI
- [x] Day 3 — locators + strict mode
- [x] Day 4 — hooks + describe + tags
- [x] Day 5 — waits + no sleeps
- [x] Day 6 — full checkout journey
- [x] Day 7 — consolidation
- [x] Day 8 — fixtures
- [x] Day 9 — test data + env config
- [ ] Day 10 — debugging (trace only — rest pending)
- [x] Day 11 — network mocking
- [x] Day 12 — API testing
- [x] Day 13 — flakiness + parallelism
- [ ] Day 14 — Week 2 review
- [ ] Day 15–21 — Page Object Model
- [ ] Day 22–30 — CI/CD + interview prep
