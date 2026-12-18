export function summarize(rows, today = new Date().toISOString().slice(0, 10)) {
  const open = rows.filter((r) => r.status !== "Done");
  return {
    tasks: rows.length,
    active: open.length,
    overdue: open.filter((r) => r.due < today).length,
    done: rows.length - open.length,
  };
}
