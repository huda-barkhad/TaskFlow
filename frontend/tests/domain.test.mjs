import test from "node:test";
import assert from "node:assert/strict";
import fixtures from "../../backend/fixtures/tasks.json" with { type: "json" };
import { fromFixtures, forParent, search, summarize } from "../src/index.mjs";
import { validateRecord } from "../src/features/tasks/validate.mjs";
test("group and search the twelve sample tasks", () => {
  const { groups, rows } = fromFixtures(fixtures);
  assert.equal(groups.length, 3);
  assert.equal(rows.length, 12);
  assert.ok(forParent(rows, 1).every((r) => r.parentId === 1));
  assert.equal(search(rows, rows[0].title.toUpperCase())[0].id, 1);
});
test("reject invalid task data", () =>
  assert.throws(() =>
    validateRecord({ ...fixtures[0].record, parentId: 1, due: "2026-02-30" }),
  ));
test("verify workload business rules", () => {
  const result = summarize(
    [
      { title: "Old", owner: "A", due: "2026-01-01", status: "To do" },
      { title: "Today", owner: "A", due: "2026-01-02", status: "In progress" },
      { title: "Done", owner: "B", due: "2026-01-01", status: "Done" },
    ],
    "2026-01-02",
  );
  assert.deepEqual(result, {
    open: 2,
    completed: 1,
    byOwner: { A: 2 },
    overdue: ["Old"],
  });
});
