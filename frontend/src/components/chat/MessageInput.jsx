import { useRef } from "react";
import { Send } from "lucide-react";
import useSocket from "../../hooks/useSocket";
import useSubmit from "../../hooks/useSubmit";
import { sendMessage } from "../../services/chatService";

export default function MessageInput({ id }) {
  const { socket, refresh } = useSocket();
  const lastEvent = useRef(0);

  const { busy, submit } = useSubmit(async fields => {
    await sendMessage(id, fields.content);
    refresh();
  });

  function typing() {
    if (Date.now() - lastEvent.current < 800) return;

    lastEvent.current = Date.now();
    socket?.emit("typing", id);
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input name="content" placeholder="Write a reply…" required readOnly={busy}
        maxLength={2000} onChange={typing} />
      <button className="primary" aria-label="Send reply" disabled={busy}><Send size={18} /></button>
    </form>
  );
}
