import { expect, test } from "@playwright/test";
import { SEED_PROJECT_ID, SEED_SCENARIO_ID, SEED_SCENARIO_TITLE } from "./fixtures";

/**
 * 04 - Test scenarios & test cases.
 * Scenarios are listed via GET /api/scenarios?project_id=... and each
 * scenario's test cases are nested under GET /api/scenarios/:id/test-cases.
 * This spec confirms both exist for the seeded project/scenario.
 */
test.describe.skip("Test scenarios", () => {
  test("scenarios list exists for the seeded project", async ({ request }) => {
    const response = await request.get("/api/scenarios", {
      params: { project_id: SEED_PROJECT_ID },
    });
    expect(response.ok()).toBeTruthy();

    const scenarios = await response.json();
    expect(Array.isArray(scenarios)).toBeTruthy();
    expect(scenarios.length).toBeGreaterThan(0);
  });

  test("seeded scenario exists with expected fields", async ({ request }) => {
    const response = await request.get("/api/scenarios", {
      params: { project_id: SEED_PROJECT_ID },
    });
    const scenarios = await response.json();

    const scenario = scenarios.find((s: { id: number }) => s.id === SEED_SCENARIO_ID);
    expect(scenario).toBeTruthy();
    expect(scenario.title).toBe(SEED_SCENARIO_TITLE);
    expect(scenario.project_id).toBe(SEED_PROJECT_ID);
    expect(scenario).toHaveProperty("priority");
    expect(scenario).toHaveProperty("status");
  });
});

test.describe.skip("Test cases", () => {
  test("seeded scenario has at least one test case", async ({ request }) => {
    const response = await request.get(`/api/scenarios/${SEED_SCENARIO_ID}/test-cases`);
    expect(response.ok()).toBeTruthy();

    const testCases = await response.json();
    expect(Array.isArray(testCases)).toBeTruthy();
    expect(testCases.length).toBeGreaterThan(0);

    for (const testCase of testCases) {
      expect(testCase.scenario_id).toBe(SEED_SCENARIO_ID);
      expect(testCase).toHaveProperty("title");
      expect(testCase).toHaveProperty("priority");
    }
  });

  test("creating a test case attaches it to the scenario", async ({ request }) => {
    const createResponse = await request.post("/api/test-cases", {
      data: {
        scenario_id: SEED_SCENARIO_ID,
        title: `Playwright test case ${Date.now()}`,
        preconditions: "N/A",
        steps: "Created by automated test",
        expected_result: "Test case appears under the scenario",
        priority: "medium",
        automation_status: "not_automated",
      },
    });
    expect(createResponse.status()).toBe(201);

    const created = await createResponse.json();
    expect(created.scenario_id).toBe(SEED_SCENARIO_ID);

    const listResponse = await request.get(`/api/scenarios/${SEED_SCENARIO_ID}/test-cases`);
    const testCases = await listResponse.json();
    expect(testCases.some((tc: { id: number }) => tc.id === created.id)).toBeTruthy();

    // Clean up so repeated test runs don't accumulate data.
    await request.delete(`/api/test-cases/${created.id}`);
  });
});
