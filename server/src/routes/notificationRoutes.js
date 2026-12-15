import { Router } from "express";
import { listNotifications, markRead } from "../controllers/notificationController.js";

const router = Router();

router.get("/", listNotifications);
router.patch("/read", markRead);

export default router;
