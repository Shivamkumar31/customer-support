import Feedback from "../models/Feedback.js";
import Ticket from "../models/Ticket.js";
import { getTicket } from "../services/ticketService.js";
import { refreshInbox } from "../services/notificationService.js";

export async function readFeedback(req, res) {
  const ticket = await getTicket(req.params.id, req.user);
  res.json(await Feedback.findOne({ ticketId: ticket._id }));
}

export async function rate(req, res) {
  const ticket = await getTicket(req.params.id, req.user);
  const { rating, comment } = req.body;

  if (ticket.status !== "Resolved" || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Rate a resolved ticket with a score from 1 to 5." });
  }

  // A repeat request can finish closing a ticket after an interrupted save.
  const feedback = await Feedback.findOneAndUpdate(
    { ticketId: ticket._id },
    { $setOnInsert: { rating, comment, customerId: req.user._id, agentId: ticket.agentId } },
    { upsert: true, new: true, runValidators: true }
  );

  await Ticket.updateOne(
    { _id: ticket._id, status: "Resolved" },
    { $set: { status: "Closed" }, $push: { history: { text: "Customer rated and closed" } } }
  );

  refreshInbox(req.app.locals.io, ticket);
  res.json(feedback);
}
