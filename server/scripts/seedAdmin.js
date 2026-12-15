import { randomBytes } from "node:crypto";
import User from "../src/models/User.js";
import { createUser } from "../src/services/authService.js";

export async function seedAdmin() {
  if (await User.exists({ role: "admin" })) return;

  const email = "admin@supportflow.local";
  const password = randomBytes(12).toString("hex");

  await createUser({ name: "Admin", email, password }, "admin");
  console.log("Save this local admin login. It appears only once.");
  console.log(email, password);
}
