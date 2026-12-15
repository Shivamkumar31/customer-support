import User from "../models/User.js";
import { createUser } from "../services/authService.js";

export async function addAgent(req, res) {
  const agent = await createUser(req.body, "agent");
  res.status(201).json({ _id: agent.id, name: agent.name, email: agent.email });
}

export async function listAgents(req, res) {
  const agents = await User.find({ role: "agent" }).select("name email").sort("name");
  res.json(agents);
}
