import { expect, test } from "@playwright/test";
import { SEED_PROJECT_ID, SEED_PROJECT_NAME } from "./fixtures";

/**
 * 02 - Projects.
 * Confirms a known seeded project exists and is retrievable via the
 * GET /api/projects/:projectId endpoint, and that a non-existent project
 * correctly reports 404 (existence is enforced both ways).
 */
test.describe.skip("Projects", () => {
  test("seeded project exists and has expected fields", async ({ request }) => {
    const response = await request.get(`/api/projects/${SEED_PROJECT_ID}`);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.project).toBeTruthy();
    expect(body.project.id).toBe(SEED_PROJECT_ID);
    expect(body.project.name).toBe(SEED_PROJECT_NAME);
    expect(body.project).toHaveProperty("created_at");
    expect(body.project).toHaveProperty("updated_at");
  });

  test("seeded project is present in the projects list from dashboard", async ({ request }) => {
    const response = await request.get("/api/dashboard");
    const body = await response.json();

    const project = body.projects.find((p: { id: number }) => p.id === SEED_PROJECT_ID);
    expect(project).toBeTruthy();
    expect(project.name).toBe(SEED_PROJECT_NAME);
  });

  test("requesting a non-existent project returns 404", async ({ request }) => {
    const response = await request.get("/api/projects/999999");
    expect(response.status()).toBe(404);
  });
});
