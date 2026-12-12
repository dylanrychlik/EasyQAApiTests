/**
 * Shared test data for the EasyQA API test suite.
 *
 * The backend is seeded with a demo project (id 1, originally "Velocity Commerce",
 * renamed to "test project" by tests/09-project-rename-put.spec.ts),
 * which has a stable set of releases, scenarios, test cases, and test runs
 * that we use as known-good fixtures for existence checks.
 */
export const SEED_PROJECT_ID = 1;
export const SEED_PROJECT_NAME = "test project";

export const SEED_RELEASE_ID = 1;
export const SEED_RELEASE_NAME = "Spring Checkout Refresh";

export const SEED_SCENARIO_ID = 1;
export const SEED_SCENARIO_TITLE = "Checkout with multiple payment methods";

export const SEED_TEST_RUN_ID = 1;
export const SEED_TEST_RUN_NAME = "Checkout regression sweep";
