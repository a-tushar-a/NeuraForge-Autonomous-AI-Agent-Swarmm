import { Router } from "express";
import { SwarmController } from "../controllers/swarm.controller";

const router = Router();

// POST /api/swarm/execute
router.post("/execute", SwarmController.execute);

export default router;
