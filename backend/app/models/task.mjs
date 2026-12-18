import { text, check } from "../core/security.mjs";
import { oneOf, date } from "../utils/validation.mjs";
export const states = ["To do", "In progress", "Done"];
export function validate(input) {
  const title = text(input.title);
  return {
    title,
    owner: text(input.owner),
    due: date(input.due),
    priority: oneOf(input.priority, ["Normal", "High", "Low"]),
  };
}
