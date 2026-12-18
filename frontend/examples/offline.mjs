import fixtures from "../../backend/fixtures/tasks.json" with { type: "json" };
import { fromFixtures, forParent, summarize } from "../src/index.mjs";
const { groups, rows } = fromFixtures(fixtures);
const reports = groups.map((group) => ({
  project: group.title,
  ...summarize(forParent(rows, group.id), "2026-03-01"),
}));
console.log(JSON.stringify(reports, null, 2));
