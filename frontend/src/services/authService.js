import { api } from "./api";

export function login(data) {
  return api("/auth/login", "POST", data);
}

export function register(data) {
  return api("/auth/register", "POST", data);
}
