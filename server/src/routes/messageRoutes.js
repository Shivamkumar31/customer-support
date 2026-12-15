import { Router } from "express";
import { listMessages, send } from "../controllers/messageController.js";
import { allow } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/:id/messages", listMessages);
router.post("/:id/messages", allow("customer", "agent"), send);

export default router;
