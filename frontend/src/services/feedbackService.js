import { api } from "./api";

export function rateTicket(id, data) {
  return api("/tickets/" + id + "/feedback", "POST", {
    rating: Number(data.rating),
    comment: data.comment
  });
}
