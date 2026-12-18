import { check, authorize } from "../core/security.mjs";
import { transaction } from "../database/connection.mjs";
import { id, oneOf } from "../utils/validation.mjs";
import { validate, states } from "../models/task.mjs";
import { requireParent } from "./projects.mjs";
import * as repo from "../repositories/tasks.mjs";
export function create(user, data) {
  authorize(user);
  requireParent(user, id(data.parentId));
  return repo.insert(user.tenant, data.parentId, validate(data), states[0]);
}
export function change(user, data) {
  authorize(user);
  transaction(() => {
    const key = id(data.id);
    check(
      repo.list(user).some((r) => r.id === key),
      404,
      "Unknown task",
    );
    repo.setStatus(user, key, oneOf(data.status, states));
  });
}
