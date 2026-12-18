import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
test("create a project, save a task and update its status", async ({
  page,
}) => {
  const key = execFileSync(
    process.execPath,
    ["scripts/provision.mjs", "test-" + Date.now(), "admin"],
    { cwd: "backend" },
  )
    .toString()
    .trim();
  await page.goto("http://localhost:3000");
  await page.getByLabel("Workspace key").fill(key);
  await page.getByRole("button", { name: "Continue" }).click();
  async function fill(label, values) {
    const submit = page.getByRole("button", { name: label });
    const form = page.locator("form").filter({ has: submit });
    for (const [field, value] of Object.entries(values)) {
      const control = form.locator("[name=" + field + "]");
      if (["type", "kind", "priority"].includes(field))
        await control.selectOption(value);
      else await control.fill(value);
    }
    await submit.click();
  }
  await fill("Create project", {
    title: "Launch checklist",
    lead: "Samira",
  });
  const row = {
    title: "Review landing page",
    owner: "Ali",
    priority: "Normal",
    due: "2026-01-21",
  };
  await fill("Add task", row);
  const status = page.getByLabel("Status for " + row.title);
  await status.selectOption("Done");
  await expect(status).toHaveValue("Done");
  await expect(page.locator("article.row small")).toContainText("· Done");
  await page.getByLabel("Filter tasks").fill("zzzz-missing");
  await expect(status).toHaveCount(0);
});
