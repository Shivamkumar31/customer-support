import { Server } from "socket.io";
import { clientUrl } from "../config/env.js";
import { readUser } from "../services/authService.js";
import { chatSocket } from "./chatSocket.js";

export function startSockets(server) {
  const io = new Server(server, { cors: { origin: clientUrl } });

  io.use(async (socket, next) => {
    try {
      socket.user = await readUser(socket.handshake.auth.token);
      next();
    } catch {
      next(new Error("Please sign in again."));
    }
  });

  io.on("connection", (socket) => {
    const user = socket.user;
    socket.join(user.id);
    if (user.role === "admin") socket.join("admins");
    chatSocket(io, socket, user);
  });

  return io;
}
