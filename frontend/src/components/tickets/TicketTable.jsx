import { Link } from "react-router-dom";
import Badge from "../common/Badge";

export default function TicketTable({ rows }) {
  if (!rows.length) return <div className="panel muted">No matching tickets yet.</div>;

  return (
    <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
      {rows.map(ticket => (
        <Link key={ticket._id} to={"/tickets/" + ticket._id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl p-5 hover:bg-teal-50">
          <div className="min-w-0 flex-1">
            <p className="muted">#{ticket._id.slice(-6)} · {ticket.category} · {ticket.priority} priority</p>
            <p className="my-1 break-words font-semibold">{ticket.subject}</p>
            <p className="muted break-words">{ticket.customerId.name} → {ticket.agentId?.name || "Unassigned"}</p>
          </div>
          <Badge status={ticket.status} />
        </Link>
      ))}
    </div>
  );
}
