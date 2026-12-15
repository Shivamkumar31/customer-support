import { createUser, loginUser } from "../services/authService.js";

export async function register(req, res) {
  await createUser(req.body, "customer");
  res.status(201).json({ message: "Account created." });
}

export async function login(req, res) {
  const session = await loginUser(req.body);
  res.json(session);
}
