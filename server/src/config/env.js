import "dotenv/config";
import { randomBytes } from "node:crypto";

export const port = process.env.PORT || 5000;
export const clientUrl = process.env.CLIENT_URL || "http://localhost:8000";
export const secret = process.env.JWT_SECRET || randomBytes(32).toString("hex");
