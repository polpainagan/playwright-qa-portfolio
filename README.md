# Playwright QA Portfolio

[![Playwright Tests](https://github.com/polpainagan/playwright-qa-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/polpainagan/playwright-qa-portfolio/actions/workflows/playwright.yml)

UI and API test automation written in **Playwright + JavaScript**. It shows how I plan, write and run automated tests: clear test cases, reusable page objects, positive, negative and security checks, and a CI pipeline that runs every test on each push.

**[View the latest test report](https://polpainagan.github.io/playwright-qa-portfolio/)** · **[Read the test cases](docs/test-cases.md)**

## What is tested

| Area | Application under test | Tests |
|---|---|---|
| Login and session | [Swag Labs](https://www.saucedemo.com) demo shop (UI) | 7 |
| Product catalog, sorting and cart | Swag Labs (UI) | 6 |
| Checkout and order summary | Swag Labs (UI) | 5 |
| Booking REST API: auth and full CRUD | [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) (API) | 11 |
| **Total** | | **29** |

Coverage includes:
- **End-to-end flow:** log in → add to cart → checkout → order confirmation
- **Validation:** every required field on the login and checkout forms
- **Security:** blocked pages when logged out, locked accounts, API updates without a token
- **Calculations:** order subtotal, tax and total
- **API lifecycle:** create → read → update (PUT and PATCH) → delete → confirm 404

## How it is built

- **Page Object Model:** each page's locators and actions live in [`pages/`](pages), so tests read like test steps.
- **Custom fixtures:** [`fixtures/pages.js`](fixtures/pages.js) provides page objects and a ready logged-in session to each test.
- **Stable locators:** `data-test` attributes and accessible roles, with no brittle CSS paths.
- **Data-driven tests:** validation cases run from small data tables instead of copy-pasted tests.
- **Traceable IDs:** every test title starts with a case ID (for example `TC-CHK-02`) that maps to [docs/test-cases.md](docs/test-cases.md).
- **Separate test data:** accounts and payloads live in [`test-data/`](test-data).
- **Failure evidence:** screenshots, video and a trace are kept for any failed test.
- **CI/CD:** a [GitHub Actions workflow](.github/workflows/playwright.yml) runs all tests on every push and pull request, then publishes the HTML report to GitHub Pages.

```
├── .github/workflows/playwright.yml   CI pipeline
├── docs/test-cases.md                 test case list with IDs and priorities
├── fixtures/pages.js                  custom Playwright fixtures
├── pages/                             page objects (Login, Inventory, Cart, Checkout)
├── test-data/                         users, customer and booking data
├── tests/
│   ├── ui/                            login, inventory, checkout specs
│   └── api/                           booking API specs
└── playwright.config.js               "ui" and "api" projects
```

## Run it yourself

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npx playwright install chromium

npm test              # all tests
npm run test:ui       # UI tests only
npm run test:api      # API tests only
npm run test:smoke    # @smoke tests only
npm run test:headed   # watch the UI tests in a browser
npm run report        # open the HTML report
```

## About me

**Jhun Paul M. Painagan**, Manual & Automation Quality Engineer with 5+ years of experience testing web and mobile applications: SIT, UAT, regression, end-to-end, API and database testing, Playwright automation, and AI-assisted QA.

[LinkedIn](https://www.linkedin.com/in/jhun-paul-painagan/)

> The demo sites used here are public practice applications. This project contains no code or data from any employer.
