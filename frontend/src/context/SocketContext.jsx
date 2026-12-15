import { createContext, useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { connectSocket } from "../socket/socket";

export const SocketContext = createContext(null);

export function SocketProvider({ children }) {
  const { token } = useAuth();
  const [socket, setSocket] = useState(null);
  const [version, setVersion] = useState(0);

  function refresh() {
    setVersion(previous => previous + 1);
  }

  useEffect(() => {
    const connection = connectSocket(token);
    setSocket(connection);

    connection.on("connect", refresh);
    connection.on("refresh", refresh);

    return () => connection.disconnect();
  }, [token]);

  return (
    <SocketContext.Provider value={{ socket, version, refresh }}>
      {children}
    </SocketContext.Provider>
  );
}
