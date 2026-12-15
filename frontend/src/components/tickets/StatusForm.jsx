import useSubmit from "../../hooks/useSubmit";
import useSocket from "../../hooks/useSocket";
import { updateStatus } from "../../services/ticketService";

export default function StatusForm({ ticket }) {
  const { refresh } = useSocket();
  const { busy, submit } = useSubmit(async fields => {
    await updateStatus(ticket._id, fields.status);
    refresh();
  });

  return (
    <form onSubmit={submit} className="space-y-3">
      <select name="status" aria-label="New status" required defaultValue="">
        <option value="">Change status</option>
        {["Open", "Pending", "Resolved"].filter(s => s !== ticket.status)
          .map(s => <option key={s}>{s}</option>)}
      </select>
      <button className="primary" disabled={busy}>Save status</button>
    </form>
  );
}
