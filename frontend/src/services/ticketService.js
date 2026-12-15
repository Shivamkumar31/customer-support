import { api } from "./api";

export function createTicket(data) {
  return api("/tickets", "POST", data);
}

export function assignAgent(id, agentId) {
  return api("/tickets/" + id + "/assign", "PATCH", { agentId });
}

export function updateStatus(id, status) {
  return api("/tickets/" + id + "/status", "PATCH", { status });
}
