import Notification from "../models/Notification.js";

export async function notify(io, ticket, userId, message) {
  await Notification.create({ userId, ticketId: ticket._id, message });
  io.to(String(userId)).emit("refresh");
}

export function refreshInbox(io, ticket) {
  io.to("admins").emit("refresh");
  io.to(String(ticket.customerId)).emit("refresh");

  if (ticket.agentId) {
    io.to(String(ticket.agentId)).emit("refresh");
  }
}
