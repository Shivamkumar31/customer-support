import Notification from "../models/Notification.js";

export async function listNotifications(req, res) {
  const rows = await Notification.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .limit(30);

  res.json(rows);
}

export async function markRead(req, res) {
  await Notification.updateMany({ userId: req.user._id }, { isRead: true });
  res.json({ message: "All caught up." });
}
