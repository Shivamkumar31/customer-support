import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ["customer", "agent", "admin"], default: "customer" }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
