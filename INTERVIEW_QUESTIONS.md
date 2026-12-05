# Interview Questions — Playwright + QA Automation

Plain English. Say each answer out loud in 60 seconds.

**Boxes:**
- `[ ]` — not covered yet
- `[~]` — covered in study, but you cannot yet answer it without notes
- `[x]` — you answered it out loud, no notes, and it was correct

**Progress (04-Dec):** 32 of 71 covered · 0 of 71 proven out loud.

> The `[~]` marks are honest, not modest. You have *seen* all of these in code. You have *spoken* none of them. Getting from `[~]` to `[x]` is 60 seconds per question, out loud, no notes — that's the whole exercise, and it's the part people skip.

---

## Basics

- [x] **1. What is Playwright? Why use it instead of Selenium or Cypress?**
> Playwright is a tool that controls a real browser from code. It waits for the page by itself, it can run many tests at the same time, and it records what happened when a test failed. Selenium needs more setup and more waiting code from you. Cypress has trouble with more than one tab or one browser.

- [X] **2. What are browser, context, and page?**
> The browser is the whole program. A context is like a fresh private window — its own cookies, its own memory. A page is one tab inside it. Every test gets its own context, so one test cannot affect another.

- [X] **3. What does `fullyParallel` do?**
> It lets tests inside the same file run at the same time, not only tests in different files. You turn it off when tests in a file depend on each other.

- [X] **4. What is the difference between `--headed`, `--ui`, and `--debug`?**
> Headed just shows the browser window. UI mode is a screen where you can click through results and watch a test again. Debug stops the test before the first step, so you can run it one step at a time.

- [X] **5. How do you run only the smoke tests?**
> Give the test a tag like `@smoke`, then run with `--grep @smoke`.

---

## Locators

- [X] **6. Why use role-based locators?**
> Because they find elements the way a user sees them — a button, a link, a heading. They don't break when the CSS or the page layout changes.

- [X] **7. What is a strict mode violation, and how do you fix it?**
> It means your locator found more than one element, and Playwright will not guess which one you want. Fix it by being more specific — filter by text, add the name, or search inside a smaller part of the page. Using `.first()` hides the problem instead of fixing it.

- [X] **8. `getByRole` vs `getByText` vs `getByTestId`?**
> Role is best, because it matches what the user sees. Text is fine, but it breaks when the wording changes. `testId` is an agreement with the developers — use it when there is no natural way to find the element.

- [X] **9. How do you pick one item from a list?**
> Start from the list item that contains the product name, then search inside it for the button. Never use a position number like "item 3" — the list changes.

---

## Waits and assertions

- [X] **10. What is a web-first assertion?**
> It is an assertion that keeps checking until it passes or time runs out. The old way checks only once, and gives up too early.

- [X] **11. How does Playwright handle waiting?**
> You don't write waits. Before clicking or typing, Playwright waits until the element is ready. Assertions also keep retrying. So the page can be slow and the test still works.

- [X] **12. `toHaveText` vs `textContent()`?**
> `toHaveText` keeps checking until the text matches. `textContent()` reads the text one time — if the page is not ready, you get old text or nothing.

- [X] **13. Why should you never use `waitForTimeout`?**
> It waits a fixed number of seconds, not for the page. If the page is slower, the test fails. If the page is fast, you wasted time. It is a guess.

---

## Hooks and fixtures

- [~] **14. `beforeEach` vs `beforeAll` — when is `beforeAll` dangerous?**
> `beforeEach` runs before every test, so every test starts clean. `beforeAll` runs once and shares everything — one problem affects all the tests, and the order starts to matter. Also, `beforeAll` has no `page`, because no tab is open yet.

- [~] **15. What is a fixture? How is it better than `beforeEach`?**
> A fixture is something a test can ask for — a logged-in page, a user, an API client. Playwright builds it only when the test asks. It is reusable and it cleans up after itself. `beforeEach` runs for every test, even when the test doesn't need it.

- [~] **16. What are fixture scopes?**
> Normal fixtures are rebuilt for every test. Worker scope builds once for a group of tests — good for expensive setup. Auto means it runs for every test without being asked.

- [~] **17. How do page objects get into tests?**
> Through fixtures. The fixture creates the page object, and the test just asks for it by name. Tests never write `new LoginPage(page)`.

- [ ] **18. How do you avoid logging in before every test?**
> Log in once, save the cookies to a file with `storageState`, and every test starts already logged in.

---

## Data and environment

- [~] **19. How do you manage config for dev, staging, and prod?**
> Keep the values in `.env` files, one per environment, load them with dotenv, and read them in the config with a default. The `.env` file is not committed; `.env.example` is.

- [ ] **20. How do you stop two parallel tests from using the same data?**
> Give each test its own data — add a timestamp or a random number to the name or email — or create the data through the API inside the test.

- [ ] **21. How do you handle secrets in CI?**
> Store them in CI secrets and pass them in as environment variables when the pipeline runs. Never put them in the code.

---

## Debugging

- [ ] **22. A test passes locally but fails in CI. How do you debug it?**
> Open the trace first. Then check the differences: CI runs without a screen, tests run in parallel, data may clash, the URL or environment may be different, and the machine may be slower.

- [~] **23. What evidence do you keep?**
> Screenshot, video, and trace when a test fails, plus the HTML report. The trace is the most useful, because it has the page, the network calls, and the console.

- [~] **24. What do you look at first in a trace?**
> The step that failed, the picture of the page at that moment, and the network tab to see if a request failed.

---

## Network and API

- [~] **25. `page.route` vs `waitForResponse`?**
> `route` lets you change the answer — fake it, block it, slow it down. `waitForResponse` only watches a real answer. With `route` you must always answer the request yourself, or it hangs.

- [~] **26. How do you test error handling when the backend is down?**
> Use `route` to return a 500, then check the page shows a clear error message and does not go blank.

- [~] **27. Why use API tests and UI tests together?**
> API tests are much faster and do not break when the design changes. UI tests are kept for the main user journeys. Most checks go to the API; a few stay on the UI.

- [~] **28. How do you validate an API response?**
> Check the status code, the content type, the shape of the data, the types, and the business rules — for example, the number of items returned matches the limit. Also test bad cases: 404, 401, 400.

---

## Flakiness

- [~] **29. How do you deal with flaky tests?**
> Retries hide the problem, so I treat every flaky result as a bug. The usual causes are fixed sleeps, shared data, weak locators, duplicate test data, and a slow environment. I repeat the run to reproduce it, then fix the cause.

- [~] **30. When are retries acceptable?**
> Only as a safety net for network noise in CI — two retries, and every flaky result is written down and checked. Never instead of fixing the test.

---

## Page objects and components

- [~] **31. What is the Page Object Model, and what problem does it solve?**
> Each page gets its own class. The class knows where everything is; the test only says what to do. When the design changes, you fix one class instead of fifty tests. The downside is over-engineering — a small project does not need 30 classes.

- [~] **32. Page object vs component — what is the difference?**
> A page object is a screen with its own URL. A component is a piece of UI that appears on many screens — header, footer, modal, toast. The page *has* a component; it does not *extend* it.

- [~] **33. How do you stop a page object becoming a 1000-line god class?**
> Split by what is reusable. Shared UI goes into components, shared behaviour goes into base classes and fixtures. Each class should answer one question: "what is on this screen?"

- [~] **34. `extends` vs "has a" — when do you use each?**
> `extends` means "is a type of" — `InventoryPage extends BasePage`. "Has a" means "carries one" — the page holds a `Header` object. Inheritance only works inside one family; composition works across anything.

- [ ] **35. Should a page object contain assertions?**
> Small ones, yes — like `expectError(message)`. It keeps the test readable. But keep the *business decision* in the test: the page object can check "an error appeared", it should not decide "this is the right error for this scenario".

- [~] **36. Where do locators live, and why not in the test?**
> In the page object or component. A locator in a test is a duplicate — when the page changes you have to hunt through every spec file. One locator, one owner.

- [~] **37. Why does the class name have to match the file name?**
> It doesn't have to, technically. It's a convention so imports never surprise you, and case-sensitive systems like Linux CI won't break on `LoginPage` vs `loginpage`.

---

## Auth state and setup

- [ ] **38. What does `storageState` actually contain?**
> Cookies and `localStorage`, per origin. **Not** `sessionStorage`, and not open tabs. That's why some apps can't use it — if the session lives only in `sessionStorage`, the saved file is empty and the test starts logged out.

- [ ] **39. When does `storageState` break?**
> When the session expires, when the app stores auth in `sessionStorage`, when the test needs a *different* user, or when the app checks something device-specific. Also: any test that tests login itself must not use it.

- [ ] **40. How do you log in once for the whole suite?**
> A setup file logs in and writes the state to a JSON file. A `setup` project runs it first, and the test projects declare `dependencies: ['setup']` and `storageState: '<file>'`.

- [ ] **41. Why is a setup project better than `globalSetup`?**
> It runs as a real test, so it appears in the report, it retries like everything else, and it can use fixtures and page objects. `globalSetup` is a plain function outside the test runner — harder to debug when it fails.

---

## CI/CD

- [ ] **42. What does your pipeline run, in order?**
> Install, typecheck, lint, then tests. Typecheck before tests because a type error should fail in seconds, not after five minutes of browser work.

- [ ] **43. What do you upload from CI?**
> The HTML report, traces, screenshots and videos for failures. The trace matters most — it has the DOM, network and console at the moment of failure.

- [ ] **44. What is sharding?**
> Splitting the suite across several machines. `--shard=1/3`, `2/3`, `3/3` — each machine runs a third. It cuts wall-clock time without changing the tests.

- [ ] **45. What is the difference between retries and sharding?**
> Retries re-run a *failed* test to hide noise. Sharding runs *different* tests in parallel to save time. One is a safety net, the other is speed. Mixing them up in an interview is a bad sign.

---

## Test design and data

- [ ] **46. How do you decide what to automate?**
> Automate what is stable, repeated, and expensive to check by hand — regression, API contracts, core journeys. Don't automate what is one-off, exploratory, or still changing daily. Automation is for the boring 80%.

- [ ] **47. What makes a test bad?**
> It tests three things at once, it depends on another test's data, it asserts on implementation details, or it would still pass if the feature were broken. A test that can't fail is not a test.

- [ ] **48. How do you validate the UI against the database?**
> Run the same query the app would run, then compare the count or the value with what is on screen. If the UI shows 5 orders and the query returns 6, either the UI is filtering or it is hiding data. Both are worth a bug report.

- [ ] **49. How do you keep parallel tests from fighting over data?**
> Each test creates its own data — a unique email with a timestamp, or a record created through the API. Never rely on a shared "test user" that another worker might be editing.

---

## Accessibility, visual, performance

- [ ] **50. How do you test accessibility?**
> Automated axe scans in CI, filtered to critical and serious issues, on every page *and* every important state — menu open, modal open, cart filled. Then manual keyboard and screen-reader passes, because a passing scan does not mean accessible.

- [ ] **51. What does axe catch, and what can it never catch?**
> It catches mechanical rules: missing `alt`, missing form labels, low contrast, skipped heading levels, broken ARIA, duplicate ids. It cannot judge whether `alt` text is *meaningful*, whether focus order makes sense, or whether the page is usable with a keyboard. That's roughly the other 60% of WCAG.

- [ ] **52. How do you stop an accessibility suite being abandoned?**
> By filtering. If you assert zero violations of every severity, the build is red on day one and people switch it off. Gate only on critical and serious, and track the rest as a report.

- [ ] **53. What is visual testing, and what is the baseline problem?**
> It compares a screenshot with a stored image. The problem is the first run — there's nothing to compare against, so you must review and accept a baseline. After that, every real change looks like a failure until you re-approve it.

- [ ] **54. Why measure p95 latency instead of the average?**
> The average hides the slow tail. If 95% of users get 200ms and 5% get 8 seconds, the average looks fine and those 5% are furious. p95 is the number that matches complaints.

- [ ] **55. What is the difference between load and stress testing?**
> Load = expected traffic, does it stay fast. Stress = beyond expected, where does it break. They answer different questions, and you need both before you can say "it scales".

---

## Scenario questions

These are half of a real QA interview. Answer in four steps, out loud: **clarify → break into areas → list cases by category → prioritise by risk.** Never answer with a tool name first.

- [ ] **56. How would you test a login page?**
> First I clarify: SSO? MFA? account lockout? "remember me"? Then cases: valid and invalid credentials; empty and whitespace-only fields; SQL injection and XSS in the inputs; password case sensitivity; lockout after N attempts; session expiry; logout clearing the session; forgot-password flow; deep link to a protected page redirecting to login; keyboard-only access. For automation, critical path in UI, lockout and token rules at API level — faster and less fragile.

- [ ] **57. How would you test a search box?**
> Clarify: is it fuzzy or exact? does it search one field or many? any filters? Then: empty search; single character; very long input; special characters and regex symbols; case sensitivity; leading and trailing spaces; no results; thousands of results and pagination; sorting; relevance order; injection attempts; search while data changes; and the API behind it — response time and result count.

- [ ] **58. How would you test a file upload with a 5MB limit?**
> Boundary first: 4.99MB, exactly 5MB, 5.01MB. Then file type: allowed, disallowed, wrong extension with right content, right extension with wrong content. Then edge cases: zero-byte file, file with no extension, very long filename, special characters in the name, two files at once, upload cancelled mid-way, network drop during upload, duplicate upload, and what happens to the partial file. Plus security: can someone upload an executable renamed to `.jpg`?

- [ ] **59. How would you test a "forgot password" flow?**
> Valid email; unregistered email; already-used reset link; expired link; link used twice; weak password rejected; password confirmation mismatch; session invalidated after reset; old password no longer works; rate limiting on requests; and the security case — does the page reveal whether an email exists? That last one is a real vulnerability and often missed.

- [ ] **60. How would you test a shopping cart with discount codes?**
> Clarify the rules: percentage or fixed? stacking? expiry? per-user limit? Then: valid code; invalid code; expired code; code below minimum order; code on a discounted item; applying twice; removing an item so the cart falls below the minimum; rounding on odd amounts; cart total and tax recalculation; and concurrency — two tabs applying different codes. Money bugs live in rounding and in the order of operations.

- [ ] **61. How would you test an API endpoint?**
> Clarify: method, auth, payload, and what it changes. Then: happy path with a valid token; missing token (401); token for the wrong role (403); missing resource (404); malformed body (400/422); wrong content type; extra unknown fields; boundary values; idempotency on repeat calls; response shape and types, not just the status code; and the side effect — did the database actually change?

- [ ] **62. How would you test a mobile app differently from web?**
> Interruptions first — calls, notifications, low battery, backgrounding. Then network: 3G, offline, flaky, switching wifi to mobile data mid-request. Then device: different screen sizes, rotation, OS versions, permissions denied, storage full. Plus install, upgrade and uninstall paths, and deep links. Web has one environment; mobile has hundreds.

- [ ] **63. Release is in 2 hours and a critical test is failing. What do you do?**
> First, is it the product or the test? I check the trace and the last change. If it's the test, I say so and fix it. If it's the product, I get the developer and the product owner in one conversation and state the risk plainly: what breaks, for whom, how bad. The decision to ship is theirs, not mine — but they decide with the facts, and it's written down. I don't quietly retry it until it goes green.

- [ ] **64. The developer says "that's not a bug". How do you handle it?**
> I don't argue about opinions, I ask for the expected behaviour in writing. If the requirement is unclear, that's the real bug. I show the evidence — steps, screenshot, trace — and ask: "what should happen here?" If we still disagree, it goes to the product owner, because they own the definition of correct. Then I write the answer down so we never have this conversation again.

- [ ] **65. A bug reached production. What happens next?**
> Contain first: can we roll back or feature-flag it off. Then reproduce, find the gap — was there no test, or did the test not cover that path? Add the missing test *before* the fix, so it fails, then fix, then it passes. Then the honest part: was it a coverage gap, a data gap, or an environment gap? And write a short blameless note so the same class of bug doesn't come back.

- [ ] **66. Your test passes locally and fails in CI. Why?**
> Differences: headless vs headed, parallel workers, slower machine, different URL and data, different timezone, no fonts or viewport. I open the trace first to see which step failed. Then `--workers=1` to rule out parallel clashes, then `--repeat-each=5` to see if it's genuinely intermittent. The usual culprits are shared data and a missing wait that only shows under load.

- [ ] **67. A test is flaky. How do you investigate?**
> Reproduce it first — run it 10 times, don't guess. Then look at the trace of a failure, not a pass. Common causes: fixed sleeps, position-based locators, data shared with another test, animation, a race between a click and a request, and environment speed. I fix the cause and never mark it "known flaky" — that's how a suite becomes untrustworthy.

- [ ] **68. The requirement is one line. What do you do first?**
> Ask questions before writing a single test: who uses it, what's the happy path, what's out of scope, what happens on failure, and what does "done" mean. I write the answers down and get them confirmed. A one-line requirement is not a small task — it's an unknown task, and the ambiguity is usually where the bugs are.

- [ ] **69. How do you decide what to automate?**
> Stable, repeated, and expensive to do by hand — regression, API contracts, core journeys. Not one-off checks, not exploratory work, not features that change every day. I automate the boring 80% so the human time goes to the 20% that needs judgement. And I always ask: if this test can't fail, why does it exist?

- [ ] **70. How do you estimate testing effort for a feature?**
> Break it into areas — UI, API, data, security, integrations — and estimate cases per area, not the feature as a whole. Then add time for environment setup, data, and the unknowns, which is usually the biggest part. I give a range, not a single number, and I say what would change it. An estimate without assumptions is a guess wearing a suit.

- [ ] **71. How would you test an AI chatbot or RAG feature?**
> Not with exact-string assertions — the output is non-deterministic. I build a golden dataset of questions including unanswerable ones where "I don't know" is the correct answer. Then I score with deterministic checks where possible and LLM-as-judge for relevance, groundedness and faithfulness, and I calibrate the judge against my own human labels. Then I gate the release on pass rate, not on a single run. And I test the failure modes: hallucination, stale documents, prompt injection, and what it does when retrieval returns nothing.

---

## The four to master first

1. **#11 — how Playwright waits.** It is the reason the tool exists.
2. **#15 — fixtures.** This is what separates a beginner from someone who understands the framework.
3. **#32 — page object vs component.** The question that shows whether you have built a framework or just copied one.
4. **#29 — flaky tests.** Here they are testing your judgement, not your memory.

---

## Score

| Date | Answered out loud, no notes | Notes |
|---|---|---|
| | /71 | |
| | /71 | |
| | /71 | |

**How to run a session:** pick 5 questions from the `[~]` list. Cover the answer. Say yours out loud. Then compare. Correct and fluent → change `[~]` to `[x]`. Hesitated → leave it `[~]` and try again next time. 5 questions = 5 minutes.
