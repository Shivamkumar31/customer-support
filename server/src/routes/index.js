import { Router } from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import auth from "./authRoutes.js";
import agents from "./userRoutes.js";
import tickets from "./ticketRoutes.js";
import messages from "./messageRoutes.js";
import feedback from "./feedbackRoutes.js";
import notifications from "./notificationRoutes.js";

const router = Router();

router.use("/auth", auth);
router.use(authenticate);
router.use("/agents", agents);
router.use("/tickets", tickets);
router.use("/tickets", messages);
router.use("/tickets", feedback);
router.use("/notifications", notifications);

export default router;
