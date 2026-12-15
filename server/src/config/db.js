import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/supportflow";

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 6000 });
  console.log("MongoDB connected");
}
