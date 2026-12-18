import { check } from "../core/security.mjs";
export function oneOf(v, allowed) {
  check(allowed.includes(v), 400, "Invalid selection");
  return v;
}
export function id(v) {
  check(Number.isSafeInteger(v) && v > 0, 400, "Invalid record id");
  return v;
}
export function date(v) {
  check(
    typeof v === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(v) &&
      Number.isFinite(Date.parse(v)) &&
      new Date(v).toISOString().slice(0, 10) === v,
    400,
    "Use a valid YYYY-MM-DD date",
  );
  return v;
}
