import { text, id, choice, date } from "../../validators/fields.mjs";
import { statuses } from "../../constants/statuses.mjs";
export function validateUpdate(input) {
  return { id: id(input.id), status: choice(input.status, statuses) };
}
export function validateRecord(input) {
  const title = text(input.title),
    parentId = id(input.parentId);
  return {
    parentId,
    title,
    owner: text(input.owner),
    priority: choice(input.priority, ["Low", "Normal", "High"]),
    due: date(input.due),
  };
}
