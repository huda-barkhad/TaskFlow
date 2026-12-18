import * as repo from "../repositories/projects.mjs";
import { validate } from "../models/project.mjs";
import { authorize, check } from "../core/security.mjs";
export function create(user, data) {
  authorize(user);
  return repo.insert(user.tenant, validate(data));
}
export function requireParent(user, id) {
  const group = repo.list(user.tenant).find((g) => g.id === id);
  check(group, 404, "Unknown project");
  return group;
}
