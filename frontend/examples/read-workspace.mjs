import { connect, forParent, summarize } from "../src/index.mjs";
const api = connect({
  key: process.env.WORKSPACE_KEY,
  baseUrl: process.env.API_URL,
});
const { groups, rows } = await api.refresh();
console.log(
  JSON.stringify(
    groups.map((group) => ({
      project: group.title,
      ...summarize(
        forParent(rows, group.id),
        new Date().toISOString().slice(0, 10),
      ),
    })),
    null,
    2,
  ),
);
