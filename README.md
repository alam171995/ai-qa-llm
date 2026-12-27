# AI QA LLM

A Playwright JavaScript test automation project for validating the SauceDemo login experience across Chromium, Firefox, and WebKit.

## Prerequisites

- Node.js 20 or newer
- npm

## Setup

Install project dependencies:

```bash
npm ci
```

Install the Playwright browsers:

```bash
npx playwright install
```

## Running tests

Run the complete test suite:

```bash
npx playwright test
```

Run one spec:

```bash
npx playwright test tests/auth/standard-login.spec.js
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run tests interactively in headed mode:

```bash
npx playwright test --headed
```

Run only smoke tests:

```bash
npx playwright test --grep @smoke
```

Open the HTML report after a run:

```bash
npx playwright show-report
```

## Current coverage

- Environment baseline: the SauceDemo login page loads and exposes the username and password fields.
- Standard user login: the inventory page loads after valid credentials are submitted.
- The test plan in `specs/saucedemo-login.md` also documents lockout, required-field, and invalid-credential scenarios.

## Project structure

```text
src/
  fixtures/       Custom Playwright fixtures
  pages/          Page Object classes
  utils/          Shared pure helpers
tests/
  auth/           Authentication specs
  data/           JSON and CSV test data
  seed.spec.js    Environment baseline test
specs/            Playwright test plans
playwright.config.js
```

## Configuration

The Playwright configuration is in `playwright.config.js`.

- Tests run from `tests/`
- Chromium, Firefox, and WebKit projects are enabled
- Tests run in parallel
- Trace collection is enabled on the first retry
- CI uses retries and a single worker
- Reports are written to `playwright-report/`

## Test conventions

- Import `test` and `expect` from `src/fixtures/base.fixture.js`
- Put reusable page behavior in classes under `src/pages/`
- Put assertions in spec files, not page objects
- Prefer accessible locators in this order: role, label, test ID, static text
- Use `tests/data/` for test data rather than inlining credentials
- Use the existing HTML reporter rather than adding a different reporter

## Test data

Shared credentials are stored in `tests/data/users.json`. The project uses SauceDemo's public test credentials:

```text
standard_user / secret_sauce
locked_out_user / secret_sauce
```
