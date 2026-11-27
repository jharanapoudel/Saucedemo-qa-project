# SauceDemo + ReqRes - Playwright Automation

UI automation for SauceDemo (https://www.saucedemo.com/) and API automation for ReqRes (https://reqres.in/),
written with Playwright and TypeScript.

## Structure
```
automation/
  locators/      selectors only
  pages/         page objects (actions, no assertions)
  fixtures/      page objects, loginAs, startCheckout
  test-data/     users, products, checkout data
  ui-tests/      login, inventory, cart, checkout, special-users
  api/           client, services, types for ReqRes
  api-tests/     ReqRes users and auth tests
scripts/         summarize-report.js
evidence/        reports and screenshots
playwright.config.ts
```

## Setup
```
npm install
npx playwright install
cp .env.example .env      # optional: add your own REQRES_API_KEY (never commit .env)
```

## Run
```
npm test              # everything
npm run test:ui       # Chromium, Firefox, WebKit
npm run test:api      # ReqRes
npm run report        # open the HTML report
npm run summary       # writes evidence/reports/execution-summary.md from the real run
```

## Notes
- Tests run in parallel with one retry locally; traces, screenshots and videos are kept for failures.
- `special-users.spec.ts` asserts the correct behaviour for problem_user. Where the site misbehaves, those tests fail on purpose
  - each failure is a defect to report, not something to edit away.
- ReqRes limits keyless requests per day. Use your own free key in `.env` and keep API runs small.
- SauceDemo has no API of its own, so there is no hybrid UI+API test in this project.
