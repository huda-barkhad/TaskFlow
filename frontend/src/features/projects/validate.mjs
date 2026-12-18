import { text } from "../../validators/fields.mjs";
export function validateParent(input) {
  const title = text(input.title);
  return { title, lead: text(input.lead) };
}
