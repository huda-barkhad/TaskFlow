import { db } from "../database/connection.mjs";
export function list(user) {
  return db
    .prepare(
      "SELECT r.id,r.payload,r.created,r.project_id AS parentId,r.status FROM tasks r WHERE r.tenant=? ORDER BY r.id",
    )
    .all(user.tenant)
    .map(({ payload, ...row }) => ({ ...JSON.parse(payload), ...row }));
}
export function insert(tenant, parentId, data, status) {
  return db
    .prepare(
      "INSERT INTO tasks(tenant,project_id,payload,status) VALUES(?,?,?,?)",
    )
    .run(tenant, parentId, JSON.stringify(data), status).lastInsertRowid;
}
export function setStatus(user, id, status) {
  db.prepare("UPDATE tasks SET status=? WHERE tenant=? AND id=?").run(
    status,
    user.tenant,
    id,
  );
}
