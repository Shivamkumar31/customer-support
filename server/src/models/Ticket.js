import mongoose from "mongoose";

const userId = { type: mongoose.Schema.Types.ObjectId, ref: "User" };

const ticketSchema = new mongoose.Schema({
  subject: { type: String, required: true, maxlength: 120 },
  description: { type: String, required: true, maxlength: 3000 },
  customerId: { ...userId, required: true },
  agentId: { ...userId, default: null },

  category: { type: String, enum: ["Booking", "Payment", "Technical", "Other"] },
  priority: { type: String, enum: ["Low", "Medium", "High"] },
  status: {
    type: String,
    enum: ["New", "Open", "Pending", "Resolved", "Closed"],
    default: "New"
  },

  history: [{ text: String, at: { type: Date, default: Date.now } }]
}, { timestamps: true });

export default mongoose.model("Ticket", ticketSchema);
