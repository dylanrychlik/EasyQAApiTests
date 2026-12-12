# Playwright Tests — EasyQA

Playwright test suite for the [EasyQA](https://github.com/dylanrychlik/easyQA) app
hosted at https://easyqa-test.onrender.com. API tests hit the Express/JSON API directly,
and a browser test verifies the Sentence builder project can be opened:

- **App** — Sentence Builder page availability, backend health, and dashboard aggregate endpoint
- **Projects** — `GET /api/projects/:id`
- **Releases** — nested under project details, plus create/cleanup
- **Test scenarios & test cases** — `GET`/`PUT /api/scenarios`, `GET /api/scenarios/:id/test-cases`
- **Test runs** — nested under project details, plus `GET /api/test-runs/:id/results`

## Setup

```powershell
npm install
npx playwright install chromium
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
| `tests/01-app-health.spec.ts` | Sentence Builder page and backend availability (`/`, `/api/health`, `/api/dashboard`) |
| `tests/02-projects.spec.ts` | Project existence and 404 handling |
| `tests/03-releases.spec.ts` | Release existence and creation |
| `tests/04-scenarios-and-test-cases.spec.ts` | Scenario and test case existence and creation |
| `tests/05-test-runs.spec.ts` | Test run existence and run results |
| `tests/06-sentence-builder-ui.spec.ts` | Opens the Sentence builder project in the browser |
| `tests/07-sentence-builder-test-cases.spec.ts` | Confirms the Sentence builder project has at least 10,000 test cases |
| `tests/08-sentence-builder-scenario-put.spec.ts` | Updates the Sentence builder scenario date with `PUT` |
| `tests/09-project-rename-put.spec.ts` | Renames the seeded project (id 1) to "test project" with `PUT` (skipped: project deleted) |
| `tests/10-project-delete.spec.ts` | Deletes the seeded project (id 1) with `DELETE` |

Specs 02–05 and 09 are skipped because they depend on the seeded project, which spec 10 deleted.
