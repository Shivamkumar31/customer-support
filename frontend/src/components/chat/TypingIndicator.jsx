import { useEffect, useState } from "react";
import useSocket from "../../hooks/useSocket";

export default function TypingIndicator({ id }) {
  const { socket } = useSocket();
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!socket) return;
    let timer;

    function showTyping(ticketId) {
      if (id !== ticketId) return;

      setTyping(true);
      clearTimeout(timer);
      timer = setTimeout(() => setTyping(false), 1600);
    }

    socket.on("typing", showTyping);

    return () => {
      socket.off("typing", showTyping);
      clearTimeout(timer);
    };
  }, [socket, id]);

  return <p className="muted h-5">{typing && "Typing…"}</p>;
}
