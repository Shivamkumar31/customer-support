import { Router } from "express";
import { rate, readFeedback } from "../controllers/feedbackController.js";
import { allow } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/:id/feedback", readFeedback);
router.post("/:id/feedback", allow("customer"), rate);

export default router;
