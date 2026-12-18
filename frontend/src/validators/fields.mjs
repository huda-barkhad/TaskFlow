export function text(value, max = 120) {
  if (typeof value !== "string" || !value.trim() || value.length > max)
    throw new TypeError("Expected non-empty text up to " + max + " characters");
  return value.trim();
}
export function id(value) {
  if (!Number.isSafeInteger(value) || value < 1)
    throw new RangeError("Expected a positive ID");
  return value;
}
export function choice(value, options) {
  if (!options.includes(value))
    throw new RangeError("Choose one of " + options.join(", "));
  return value;
}
export function date(value) {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    !Number.isFinite(Date.parse(value)) ||
    new Date(value).toISOString().slice(0, 10) !== value
  )
    throw new RangeError("Expected a real ISO calendar date");
  return value;
}
