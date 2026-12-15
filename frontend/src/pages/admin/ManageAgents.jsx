import toast from "react-hot-toast";
import useData from "../../hooks/useData";
import useSocket from "../../hooks/useSocket";
import useSubmit from "../../hooks/useSubmit";
import { addAgent } from "../../services/userService";
import AccountFields from "../../components/common/AccountFields";

export default function ManageAgents() {
  const { data, error } = useData("/agents");
  const { refresh } = useSocket();
  const { busy, submit } = useSubmit(async fields => {
    await addAgent(fields);
    toast.success("Agent added");
    refresh();
  });

  return (
    <>
      <h1>Support agents</h1>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <form onSubmit={submit} className="panel space-y-4">
          <h2>Add an agent</h2>
          <AccountFields />
          <button className="primary" disabled={busy}>Create agent login</button>
        </form>

        <div className="panel space-y-4">
          <h2>Team directory</h2>
          {error || (data?.length === 0 && <p className="muted">Add your first agent.</p>)}
          {data?.map(agent => (
            <div key={agent._id} className="break-all border-t border-slate-100 pt-3">
              <strong>{agent.name}</strong>
              <p className="muted">{agent.email}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
