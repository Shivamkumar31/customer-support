import Ticket from "../models/Ticket.js";
import * as tickets from "../services/ticketService.js";
import { notify, refreshInbox } from "../services/notificationService.js";

export async function details(req, res) {
  const ticket = await tickets.getTicket(req.params.id, req.user);
  await ticket.populate("customerId agentId", "name");
  res.json(ticket);
}

export async function list(req, res) {
  const rows = await Ticket.find(tickets.accessFilter(req.user))
    .populate("customerId agentId", "name")
    .sort({ updatedAt: -1 });

  res.json(rows);
}

export async function create(req, res) {
  const ticket = await tickets.createTicket(req.body, req.user);
  refreshInbox(req.app.locals.io, ticket);
  res.status(201).json(ticket);
}

export async function assign(req, res) {
  const previous = await tickets.getTicket(req.params.id, req.user);
  const ticket = await tickets.assignTicket(req.params.id, req.body.agentId);
  const io = req.app.locals.io;

  refreshInbox(io, previous);
  await notify(io, ticket, ticket.agentId, "Assigned to you · " + ticket.subject);
  res.json(ticket);
}

export async function updateStatus(req, res) {
  const ticket = await tickets.changeStatus(req.params.id, req.user, req.body.status);
  const io = req.app.locals.io;

  refreshInbox(io, ticket);
  await notify(io, ticket, ticket.customerId, ticket.status + " · " + ticket.subject);
  res.json(ticket);
}
