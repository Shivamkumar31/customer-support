import { Router } from "express";
import { addAgent, listAgents } from "../controllers/userController.js";
import { allow } from "../middleware/roleMiddleware.js";

const router = Router();

router.use(allow("admin"));
router.get("/", listAgents);
router.post("/", addAgent);

export default router;
