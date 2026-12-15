import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", unique: true, required: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  agentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, maxlength: 500 }
}, { timestamps: true });

export default mongoose.model("Feedback", feedbackSchema);
