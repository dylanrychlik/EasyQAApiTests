import { expect, test } from "@playwright/test";
import { SEED_PROJECT_ID, SEED_RELEASE_ID, SEED_RELEASE_NAME } from "./fixtures";

/**
 * 03 - Releases.
 * Releases are nested under a project's details payload (there is no
 * standalone "list all releases" endpoint), so we fetch the project and
 * assert the expected seeded release exists with the correct fields.
 */
test.describe.skip("Releases", () => {
  test("project has at least one release", async ({ request }) => {
    const response = await request.get(`/api/projects/${SEED_PROJECT_ID}`);
    const body = await response.json();

    expect(Array.isArray(body.releases)).toBeTruthy();
    expect(body.releases.length).toBeGreaterThan(0);
  });

  test("seeded release exists with expected fields", async ({ request }) => {
    const response = await request.get(`/api/projects/${SEED_PROJECT_ID}`);
    const body = await response.json();

    const release = body.releases.find((r: { id: number }) => r.id === SEED_RELEASE_ID);
    expect(release).toBeTruthy();
    expect(release.name).toBe(SEED_RELEASE_NAME);
    expect(release.project_id).toBe(SEED_PROJECT_ID);
    expect(release).toHaveProperty("status");
    expect(release).toHaveProperty("version");
  });

  test("creating a release associates it with the project", async ({ request }) => {
    const createResponse = await request.post("/api/releases", {
      data: {
        project_id: SEED_PROJECT_ID,
        name: `Playwright Test Release ${Date.now()}`,
        version: "v0.0.1",
        description: "Created by automated Playwright API test",
        status: "planned",
        target_date: "2026-12-31",
      },
    });
    expect(createResponse.status()).toBe(201);

    const created = await createResponse.json();
    expect(created).toHaveProperty("id");
    expect(created.project_id).toBe(SEED_PROJECT_ID);

    const projectResponse = await request.get(`/api/projects/${SEED_PROJECT_ID}`);
    const projectBody = await projectResponse.json();
    const found = projectBody.releases.find((r: { id: number }) => r.id === created.id);
    expect(found).toBeTruthy();

    // Clean up so repeated test runs don't accumulate data.
    await request.delete(`/api/releases/${created.id}`);
  });
});
