import test from "node:test";
import assert from "node:assert/strict";
process.env.DB_FILE = ":memory:";
const { server } = await import("../app/server.mjs");
const { provision, authenticate } = await import("../app/core/security.mjs");
const { ask, verify } = await import("../app/ai/services/assistant.mjs");
const { execute } = await import("../app/ai/tools/registry.mjs");
const admin = provision("alpha", "admin"),
  viewer = provision("alpha", "viewer"),
  other = provision("beta", "admin");
test("fail closed on invalid tools and citations", () => {
  assert.throws(() => verify(null, []));
  assert.throws(() =>
    execute(authenticate("Bearer " + viewer), "all_tenants", {}),
  );
  assert.throws(() =>
    verify({ answer: "example", refs: ["99"] }, [{ ref: "1" }]),
  );
});
test("HTTP lifecycle and workspace boundaries", async (t) => {
  const api = server();
  await new Promise((resolve) => api.listen(0, "127.0.0.1", resolve));
  t.after(() => api.close());
  const request = (
    token,
    path = "workspace",
    body,
    method = body ? "POST" : "GET",
  ) =>
    fetch("http://127.0.0.1:" + api.address().port + "/api/v1/" + path, {
      method,
      headers: { authorization: "Bearer " + token },
      body: JSON.stringify(body),
    });
  const group = {
      title: "Launch checklist",
      lead: "Samira",
    },
    row = {
      title: "Review landing page",
      owner: "Ali",
      priority: "Normal",
      due: "2026-01-21",
      parentId: 1,
    };
  assert.equal((await request("invalid")).status, 401);
  assert.equal((await request(viewer, "projects", group)).status, 403);
  assert.equal((await request(admin, "projects", group)).status, 200);
  assert.equal((await request(other, "tasks", row)).status, 404);
  assert.equal((await request(admin, "tasks", row)).status, 200);
  assert.equal((await (await request(other)).json()).rows.length, 0);
  const patch = { id: 1, status: "Done" };
  assert.equal((await request(other, "tasks", patch, "PATCH")).status, 404);
  assert.equal((await request(viewer, "tasks", patch, "PATCH")).status, 403);
  assert.equal((await request(admin, "tasks", patch, "PATCH")).status, 200);
  assert.equal(
    (await (await request(viewer)).json()).rows[0].status,
    patch.status,
  );
  const result = await ask(
    authenticate("Bearer " + admin),
    { question: "Summary", parentId: 1 },
    async () => ({ answer: "Sample", refs: ["1"] }),
  );
  assert.equal(result.sources[0].label, row.title);
});
