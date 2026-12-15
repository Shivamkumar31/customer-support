import { Link, useParams } from "react-router-dom";
import useData from "../../hooks/useData";
import useAuth from "../../hooks/useAuth";
import ChatWindow from "../chat/ChatWindow";
import RatingForm from "../feedback/RatingForm";
import Feedback from "../feedback/Feedback";
import TicketInfo from "./TicketInfo";
import Badge from "../common/Badge";

export default function TicketDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data, error } = useData("/tickets/" + id);

  if (error) return <Link to="/" className="link">{error} Return to inbox</Link>;
  if (!data) return <p>Loading ticket…</p>;

  const ticket = data._id === id ? data : null;
  if (!ticket) return <Link className="link" to="/">Ticket unavailable. Return to inbox</Link>;

  return (
    <>
      <Link className="link" to="/">← Inbox</Link>
      <div className="space-y-3">
        <Badge status={ticket.status} />
        <h1 className="break-words">{ticket.subject}</h1>
        <p className="whitespace-pre-wrap break-words">{ticket.description}</p>
      </div>

      <div key={id} className="grid items-start gap-5 xl:grid-cols-[1fr_280px]">
        <section className="min-w-0 space-y-5">
          <ChatWindow ticket={ticket} />
          {user.role === "customer" && ticket.status === "Resolved" && <RatingForm id={id} />}
          {ticket.status === "Closed" && <Feedback id={id} />}
        </section>

        <TicketInfo ticket={ticket} />
      </div>
    </>
  );
}
