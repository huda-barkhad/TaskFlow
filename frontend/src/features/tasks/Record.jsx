import { dollars } from "../../lib/display.mjs";
export default function Record({ row: r, update, busy, canEdit }) {
  return (
    <article className="row">
      <small>
        #{r.id} · {r.status}
      </small>
      <h3>{r.title}</h3>
      <p>
        {r.priority} priority · {r.owner} · Due {r.due}
      </p>
      {canEdit && (
        <select
          aria-label={"Status for " + r.title}
          value={r.status}
          disabled={busy}
          onChange={(e) => update({ id: r.id, status: e.target.value })}
        >
          {["To do", "In progress", "Done"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      )}
    </article>
  );
}
