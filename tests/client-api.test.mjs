import test from "node:test";
import assert from "node:assert/strict";
import { connect } from "../frontend/src/index.mjs";
process.env.DB_FILE = ":memory:";
const { server } = await import("../backend/app/server.mjs");
const { provision } = await import("../backend/app/core/security.mjs");
test("run a TaskFlow workflow against an isolated API", async (t) => {
  const http = server();
  await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
  t.after(() => http.close());
  const client = connect({
    baseUrl: "http://127.0.0.1:" + http.address().port,
    key: provision("test", "admin"),
  });
  const group = await client.createProject({
    title: "Website launch",
    lead: "Samira",
  });
  const result = await client.addTask({
    ...{
      title: "Scope the first milestone",
      priority: "Normal",
      owner: "Amina",
      due: "2026-01-02",
    },
    parentId: group.createdId,
  });
  const changed = await client.changeStatus({
    id: result.createdId,
    status: "Done",
  });
  assert.equal(changed.rows[0].status, "Done");
  assert.equal((await client.refresh()).rows.length, 1);
});
