import { expect, test } from "@playwright/test";

const originalTitle = "Non-verbal 9 year old vocabulary scale 2026-12-05 1628";
const updatedTitle = "Non-verbal 9 year old vocabulary scale 2026-12-12 1628";

test("PUT updates the Sentence builder scenario date to today", async ({ request }) => {
  const dashboardResponse = await request.get("/api/dashboard");
  expect(dashboardResponse.ok()).toBeTruthy();

  const dashboard: { projects: Array<{ id: number; name: string }> } = await dashboardResponse.json();
  const project = dashboard.projects.find(({ name }) => name === "Sentence builder");
  if (!project) {
    throw new Error("Sentence builder project was not found");
  }

  const scenariosResponse = await request.get("/api/scenarios", {
    params: { project_id: project.id },
  });
  expect(scenariosResponse.ok()).toBeTruthy();

  const scenarios: Array<{ id: number; title: string }> = await scenariosResponse.json();
  const scenario = scenarios.find(
    ({ title }) => title === originalTitle || title === updatedTitle,
  );
  if (!scenario) {
    throw new Error(`Scenario "${originalTitle}" was not found`);
  }

  const updateResponse = await request.put(`/api/scenarios/${scenario.id}`, {
    data: { title: updatedTitle },
  });
  expect(updateResponse.status()).toBe(200);

  const updatedScenario: { id: number; title: string } = await updateResponse.json();
  expect(updatedScenario.id).toBe(scenario.id);
  expect(updatedScenario.title).toBe(updatedTitle);

  const verifyResponse = await request.get("/api/scenarios", {
    params: { project_id: project.id },
  });
  expect(verifyResponse.ok()).toBeTruthy();

  const verifiedScenarios: Array<{ id: number; title: string }> = await verifyResponse.json();
  expect(verifiedScenarios.find(({ id }) => id === scenario.id)?.title).toBe(updatedTitle);
});
