# Playwright API Tests — EasyQA

Playwright API test suite for the [EasyQA](https://github.com/dylanrychlik/easyQA) backend
hosted at https://easyqa-test.onrender.com. These tests hit the Express/JSON API directly
(no browser) to verify existence and basic integrity of core resources:

- **App** — backend health and dashboard aggregate endpoint
- **Projects** — `GET /api/projects/:id`
- **Releases** — nested under project details, plus create/cleanup
- **Test scenarios & test cases** — `GET /api/scenarios`, `GET /api/scenarios/:id/test-cases`
- **Test runs** — nested under project details, plus `GET /api/test-runs/:id/results`

## Setup

```powershell
npm install
npx playwright install --with-deps chromium   # only needed if the request fixture requires a browser binary
```

## Running the tests

```powershell
npm test
```

By default, tests run against `https://easyqa-test.onrender.com`. To point at a local dev
server instead:

```powershell
$env:EASYQA_BASE_URL = "http://localhost:4000"
npm test
```

## Viewing the HTML report

```powershell
npm run report
```

## Test files

| File | Covers |
| --- | --- |
| `tests/01-app-health.spec.ts` | App/backend availability (`/api/health`, `/api/dashboard`) |
| `tests/02-projects.spec.ts` | Project existence and 404 handling |
| `tests/03-releases.spec.ts` | Release existence and creation |
| `tests/04-scenarios-and-test-cases.spec.ts` | Scenario and test case existence and creation |
| `tests/05-test-runs.spec.ts` | Test run existence and run results |
