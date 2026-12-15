import { readUser } from "../services/authService.js";

export async function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  req.user = await readUser(token);
  next();
}
