import { api } from "./api";

export function markRead() {
  return api("/notifications/read", "PATCH");
}
