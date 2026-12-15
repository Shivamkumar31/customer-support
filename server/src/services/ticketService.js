import Ticket from "../models/Ticket.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { requiredText } from "../validators/text.js";

// Reuse this filter for the inbox, messages and ticket details.
export function accessFilter(user) {
  if (user.role === "admin") return {};
  if (user.role === "agent") return { agentId: user._id };
  return { customerId: user._id };
}

export async function getTicket(id, user) {
  const ticket = await Ticket.findOne({ _id: id, ...accessFilter(user) });
  if (!ticket) throw new ApiError(404, "Ticket unavailable.");

  return ticket;
}

export function createTicket(data, user) {
  return Ticket.create({
    customerId: user._id,
    subject: requiredText(data.subject, "Subject"),
    description: requiredText(data.description, "Description"),
    priority: requiredText(data.priority, "Priority"),
    category: requiredText(data.category, "Category"),
    history: [{ text: "Ticket created" }]
  });
}

export async function assignTicket(id, agentId) {
  const agent = await User.findOne({ _id: requiredText(agentId, "Agent"), role: "agent" });
  if (!agent) throw new ApiError(404, "Agent unavailable.");

  const ticket = await Ticket.findOneAndUpdate(
    { _id: id, status: { $in: ["New", "Open", "Pending"] } },
    {
      $set: { agentId: agent._id, status: "Open" },
      $push: { history: { text: "Assigned to " + agent.name } }
    },
    { new: true }
  );

  if (!ticket) throw new ApiError(409, "This ticket cannot be assigned.");
  return ticket;
}

export async function changeStatus(id, user, status) {
  if (!["Open", "Pending", "Resolved"].includes(status)) {
    throw new ApiError(400, "Invalid status.");
  }

  const ticket = await Ticket.findOneAndUpdate(
    { _id: id, agentId: user._id, status: { $in: ["Open", "Pending"] } },
    {
      $set: { status },
      $push: { history: { text: user.name + " marked this " + status } }
    },
    { new: true }
  );

  if (!ticket) throw new ApiError(409, "Refresh the ticket and try again.");
  return ticket;
}
