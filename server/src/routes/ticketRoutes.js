import { Router } from "express";
import { details, create, list, assign, updateStatus } from "../controllers/ticketController.js";
import { allow } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/", list);
router.get("/:id", details);
router.post("/", allow("customer"), create);
router.patch("/:id/assign", allow("admin"), assign);
router.patch("/:id/status", allow("agent"), updateStatus);

export default router;
