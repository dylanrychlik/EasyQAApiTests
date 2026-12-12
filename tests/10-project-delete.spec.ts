import { expect, test } from "@playwright/test";
import { SEED_PROJECT_ID } from "./fixtures";

test("DELETE removes the seeded test project", async ({ request }) => {
  const deleteResponse = await request.delete(`/api/projects/${SEED_PROJECT_ID}`);
  expect(deleteResponse.status()).toBe(204);

  const verifyResponse = await request.get(`/api/projects/${SEED_PROJECT_ID}`);
  expect(verifyResponse.status()).toBe(404);

  const dashboard = await (await request.get("/api/dashboard")).json();
  expect(dashboard.projects.some((p: { id: number }) => p.id === SEED_PROJECT_ID)).toBeFalsy();
});
