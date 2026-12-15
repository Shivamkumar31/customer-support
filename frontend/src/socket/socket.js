import { io } from "socket.io-client";
import { serverUrl } from "../services/api";

export function connectSocket(token) {
  return io(serverUrl, { auth: { token } });
}
