import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { requiredText } from "../validators/text.js";
import { secret } from "../config/env.js";

export async function createUser(data, role) {
  const name = requiredText(data.name, "Name");
  const email = requiredText(data.email, "Email").toLowerCase();
  const password = data.password;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ApiError(400, "Enter a valid email.");
  }

  if (typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
    throw new ApiError(400, "Use at least 8 characters and at most 72 bytes.");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  return User.create({ name, email, passwordHash, role });
}

export async function loginUser(data) {
  const email = requiredText(data.email, "Email").toLowerCase();
  const user = await User.findOne({ email }).select("+passwordHash");

  if (!user || typeof data.password !== "string" ||
      !(await bcrypt.compare(data.password, user.passwordHash))) {
    throw new ApiError(401, "Wrong email or password.");
  }

  const token = jwt.sign({ id: user.id }, secret, { expiresIn: "8h" });
  return { token, user: { _id: user.id, name: user.name, role: user.role } };
}

export async function readUser(token) {
  let payload;

  try {
    payload = jwt.verify(token, secret);
  } catch {
    throw new ApiError(401, "Please sign in again.");
  }

  const user = await User.findById(payload.id);
  if (!user) throw new ApiError(401, "Account unavailable.");

  return user;
}
