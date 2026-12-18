import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../app/services/analytics.mjs";
import { validate } from "../app/models/task.mjs";
const sample = {
  title: "Review landing page",
  owner: "Ali",
  priority: "Normal",
  due: "2026-01-21",
};
test("reject malformed task", () => {
  assert.throws(() => validate({ ...sample, due: "2026-02-30" }));
});
test("compute project indicators", () => {
  assert.deepEqual(
    summarize(
      [
        { status: "To do", due: "2026-01-01" },
        { status: "Done", due: "2026-01-01" },
      ],
      "2026-01-02",
    ),
    { tasks: 2, active: 1, overdue: 1, done: 1 },
  );
});
