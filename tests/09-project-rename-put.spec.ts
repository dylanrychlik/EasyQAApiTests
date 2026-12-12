import { expect, test } from "@playwright/test";
import { SEED_PROJECT_ID, SEED_PROJECT_NAME } from "./fixtures";

test.skip("PUT renames the seeded project to the new name", async ({ request }) => {
  const updateResponse = await request.put(`/api/projects/${SEED_PROJECT_ID}`, {
    data: { name: SEED_PROJECT_NAME },
  });
  expect(updateResponse.status()).toBe(200);

  const updated: { id: number; name: string } = await updateResponse.json();
  expect(updated.id).toBe(SEED_PROJECT_ID);
  expect(updated.name).toBe(SEED_PROJECT_NAME);

  const verifyResponse = await request.get(`/api/projects/${SEED_PROJECT_ID}`);
  expect(verifyResponse.ok()).toBeTruthy();
  const { project } = await verifyResponse.json();
  expect(project.name).toBe(SEED_PROJECT_NAME);
});
