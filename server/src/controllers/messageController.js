import { getTicket } from "../services/ticketService.js";
import { history, sendMessage } from "../services/messageService.js";
import { notify } from "../services/notificationService.js";

export async function listMessages(req, res) {
  const ticket = await getTicket(req.params.id, req.user);
  res.json(await history(ticket._id));
}

export async function send(req, res) {
  const ticket = await getTicket(req.params.id, req.user);
  const message = await sendMessage(ticket, req.user, req.body.content);
  const recipient = req.user.role === "agent" ? ticket.customerId : ticket.agentId;
  const io = req.app.locals.io;

  io.to("admins").emit("refresh");
  io.to(req.user.id).emit("refresh");
  await notify(io, ticket, recipient, "New reply · " + ticket.subject);

  res.status(201).json(message);
}
