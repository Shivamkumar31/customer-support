import ApiError from "../utils/ApiError.js";

export function requiredText(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    throw new ApiError(400, label + " is required.");
  }

  return value.trim();
}
