import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", required: true },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  content: { type: String, required: true, maxlength: 2000 }
}, { timestamps: true });

messageSchema.index({ ticketId: 1, createdAt: 1 });

export default mongoose.model("Message", messageSchema);
