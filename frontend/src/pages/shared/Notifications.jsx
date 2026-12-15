import { Link } from "react-router-dom";
import useData from "../../hooks/useData";
import useSubmit from "../../hooks/useSubmit";
import useSocket from "../../hooks/useSocket";
import { markRead } from "../../services/notificationService";

export default function Notifications() {
  const { data, error } = useData("/notifications");
  const { refresh } = useSocket();
  const { busy, submit } = useSubmit(async () => {
    await markRead();
    refresh();
  });

  return (
    <>
      <h1>Recent updates</h1>
      <form onSubmit={submit}><button className="link" disabled={busy}>Mark all read</button></form>
      {error || (data?.length === 0 && <p>No updates yet.</p>)}

      {data?.map(item => (
        <Link key={item._id} className="panel block break-words" to={"/tickets/" + item.ticketId}>
          {!item.isRead && <span className="mr-2 font-bold text-teal-700">New</span>}
          {item.message}
        </Link>
      ))}
    </>
  );
}
