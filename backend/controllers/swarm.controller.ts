import { Request, Response } from "express";
import { executeSwarmPlan } from "../services/gemini.service";

export const SwarmController = {
  async execute(req: Request, res: Response) {
    const { task, documents = [], customInstructions = "", apiKey: bodyApiKey } = req.body;
    const headerApiKey = req.headers["x-gemini-api-key"] as string;
    const providedApiKey = bodyApiKey || headerApiKey || undefined;

    if (!task) {
      return res.status(400).json({ error: "A task description is required." });
    }

    try {
      const result = await executeSwarmPlan(task, documents, customInstructions, providedApiKey);
      return res.json(result);
    } catch (error: any) {
      console.error("Swarm controller error:", error);
      return res.status(500).json({
        error: error.message || "An unexpected error occurred during swarm execution routing."
      });
    }
  }
};
