import * as service from "../services/projects.mjs";
import { snapshot } from "../services/workspace.mjs";
export function create(user, input) {
  const createdId = service.create(user, input);
  return { ...snapshot(user), createdId };
}
