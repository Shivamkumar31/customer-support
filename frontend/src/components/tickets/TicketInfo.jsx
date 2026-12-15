import useAuth from "../../hooks/useAuth";
import AssignAgent from "./AssignAgent";
import StatusForm from "./StatusForm";

export default function TicketInfo({ ticket }) {
  const { user } = useAuth();
  const active = ["Open", "Pending"].includes(ticket.status);

  return (
    <aside className="panel min-w-0 space-y-4 break-words text-sm">
      <h2>Details · #{ticket._id.slice(-6)}</h2>
      <p>{ticket.category} · {ticket.priority} priority</p>
      <p>Customer · {ticket.customerId.name}</p>
      <p>Agent · {ticket.agentId?.name || "Unassigned"}</p>

      {user.role === "admin" && (active || ticket.status === "New") && <AssignAgent ticket={ticket} />}
      {user.role === "agent" && active && <StatusForm ticket={ticket} />}

      <h2 className="border-t border-slate-100 pt-4">Activity</h2>
      {ticket.history.map(event => (
        <div key={event._id}>
          <p>{event.text}</p>
          <time className="muted">{new Date(event.at).toLocaleString()}</time>
        </div>
      ))}
    </aside>
  );
}
