import { getTicket } from "../services/ticketService.js";

export function chatSocket(io, socket, user) {
  socket.on("typing", async (id) => {
    if (typeof id !== "string" || user.role === "admin") return;

    try {
      const ticket = await getTicket(id, user);
      if (!["Open", "Pending"].includes(ticket.status)) return;

      const recipient = user.role === "agent" ? ticket.customerId : ticket.agentId;
      io.to(String(recipient)).emit("typing", id);
    } catch {
      // Ignore stale typing events after reassignment.
    }
  });
}
