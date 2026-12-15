import Message from "../models/Message.js";
import ApiError from "../utils/ApiError.js";
import { requiredText } from "../validators/text.js";

export function history(ticketId) {
  return Message.find({ ticketId }).populate("senderId", "name").sort("createdAt _id");
}

export function sendMessage(ticket, user, content) {
  if (!["Open", "Pending"].includes(ticket.status)) {
    throw new ApiError(409, "Chat is available only on active tickets.");
  }

  return Message.create({
    ticketId: ticket._id,
    senderId: user._id,
    content: requiredText(content, "Message")
  });
}
