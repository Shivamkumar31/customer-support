import { api } from "./api";

export function addAgent(data) {
  return api("/agents", "POST", data);
}
