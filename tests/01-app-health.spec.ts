import { expect, test } from "@playwright/test";

/**
 * 01 - App / backend availability.
 * Confirms the EasyQA Express backend is up and reachable, and that the
 * dashboard aggregate endpoint (used by the app's home screen) responds
 * with the expected top-level shape.
 */
test.describe("App backend", () => {
  test("health endpoint reports ok", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toEqual({ ok: true });
  });

  test("dashboard endpoint exists and returns expected shape", async ({ request }) => {
    const response = await request.get("/api/dashboard");
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body).toHaveProperty("projects");
    expect(body).toHaveProperty("recentReleases");
    expect(body).toHaveProperty("recentRuns");
    expect(body).toHaveProperty("summary");
    expect(Array.isArray(body.projects)).toBeTruthy();
    expect(body.projects.length).toBeGreaterThan(0);
  });
});
