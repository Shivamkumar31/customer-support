export function handleError(error, req, res, next) {
  if (error.code === 11000) {
    return res.status(409).json({ message: "That entry already exists." });
  }

  if (["CastError", "ValidationError"].includes(error.name)) {
    return res.status(400).json({ message: "Check the supplied fields." });
  }

  if (error.status) {
    return res.status(error.status).json({ message: error.message });
  }

  console.error(error.name);
  res.status(500).json({ message: "Something went wrong on the server." });
}
