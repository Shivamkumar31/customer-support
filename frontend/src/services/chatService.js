import { api } from "./api";

export function sendMessage(id, content) {
  return api("/tickets/" + id + "/messages", "POST", { content });
}
