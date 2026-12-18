export function summarize(rows, asOf) {
  const active = rows.filter((row) => row.status !== "Done");
  const owners = new Map();
  for (const row of active)
    owners.set(row.owner, (owners.get(row.owner) || 0) + 1);
  return {
    open: active.length,
    completed: rows.length - active.length,
    byOwner: Object.fromEntries(owners),
    overdue: active
      .filter((row) => row.due < asOf)
      .sort((a, b) => a.due.localeCompare(b.due))
      .map((row) => row.title),
  };
}
