import { useEffect, useRef } from "react";
import useData from "../../hooks/useData";
import useAuth from "../../hooks/useAuth";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import TypingIndicator from "./TypingIndicator";

export default function ChatWindow({ ticket }) {
  const { user } = useAuth();
  const { data, error } = useData("/tickets/" + ticket._id + "/messages");
  const list = useRef(null);
  const active = ["Open", "Pending"].includes(ticket.status);

  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [data?.length]);

  if (ticket.status === "New") {
    return <p className="panel">Chat opens when an admin assigns an agent.</p>;
  }

  return (
    <div className="panel space-y-4">
      <h2>Conversation</h2>
      <div ref={list} className="h-80 space-y-4 overflow-y-auto pr-2">
        {error || (data?.length === 0 && <p className="muted">No replies yet.</p>)}
        {data?.map(message => (
          <MessageBubble key={message._id} message={message} mine={message.senderId._id === user._id} />
        ))}
      </div>

      {active && user.role !== "admin" ? (
        <>
          <TypingIndicator id={ticket._id} />
          <MessageInput id={ticket._id} />
        </>
      ) : <p className="muted">Read-only conversation</p>}
    </div>
  );
}
