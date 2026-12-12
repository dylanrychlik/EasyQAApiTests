import { expect, test } from "@playwright/test";
import { SEED_PROJECT_ID, SEED_TEST_RUN_ID, SEED_TEST_RUN_NAME } from "./fixtures";

/**
 * 05 - Test runs.
 * Test runs are nested under a project's details payload, and each run's
 * results are available via GET /api/test-runs/:id/results. This spec
 * confirms the seeded test run and its results exist.
 */
test.describe.skip("Test runs", () => {
  test("project has at least one test run", async ({ request }) => {
    const response = await request.get(`/api/projects/${SEED_PROJECT_ID}`);
    const body = await response.json();

    expect(Array.isArray(body.testRuns)).toBeTruthy();
    expect(body.testRuns.length).toBeGreaterThan(0);
  });

  test("seeded test run exists with expected fields", async ({ request }) => {
    const response = await request.get(`/api/projects/${SEED_PROJECT_ID}`);
    const body = await response.json();

    const testRun = body.testRuns.find((r: { id: number }) => r.id === SEED_TEST_RUN_ID);
    expect(testRun).toBeTruthy();
    expect(testRun.name).toBe(SEED_TEST_RUN_NAME);
    expect(testRun.project_id).toBe(SEED_PROJECT_ID);
    expect(testRun).toHaveProperty("status");
  });

  test("seeded test run has recorded results", async ({ request }) => {
    const response = await request.get(`/api/test-runs/${SEED_TEST_RUN_ID}/results`);
    expect(response.ok()).toBeTruthy();

    const results = await response.json();
    expect(Array.isArray(results)).toBeTruthy();
    expect(results.length).toBeGreaterThan(0);

    for (const result of results) {
      expect(result.test_run_id).toBe(SEED_TEST_RUN_ID);
      expect(result).toHaveProperty("status");
    }
  });

  test("requesting results for a non-existent test run returns an empty list, not an error", async ({
    request,
  }) => {
    const response = await request.get("/api/test-runs/999999/results");
    expect(response.ok()).toBeTruthy();

    const results = await response.json();
    expect(results).toEqual([]);
  });
});
