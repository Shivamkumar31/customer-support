import { Link } from "react-router-dom";
import { assignAgent } from "../../services/ticketService";
import useData from "../../hooks/useData";
import useSubmit from "../../hooks/useSubmit";
import useSocket from "../../hooks/useSocket";

export default function AssignAgent({ ticket }) {
  const { data, error } = useData("/agents");
  const { refresh } = useSocket();
  const { busy, submit } = useSubmit(async fields => {
    await assignAgent(ticket._id, fields.agentId);
    refresh();
  });

  if (error || !data) return <p>{error || "Loading agents…"}</p>;
  if (!data.length) return <Link className="link" to="/agents">Add an agent first →</Link>;

  return (
    <form onSubmit={submit} className="space-y-3">
      <select name="agentId" aria-label="Agent" required defaultValue="">
        <option value="">Choose agent</option>
        {data.map(agent => <option key={agent._id} value={agent._id}>{agent.name}</option>)}
      </select>
      <button className="primary" disabled={busy}>Assign ticket</button>
    </form>
  );
}
