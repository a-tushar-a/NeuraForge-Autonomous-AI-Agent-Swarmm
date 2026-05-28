import { Type } from "@google/genai";

export const SupervisorAgent = {
  name: "Supervisor",
  description: "Task Planner & Orchestrator of the Swarm",
  
  generatePrompt(task: string, customInstructions?: string): string {
    return `You are NeuraForge's Supervisor Agent (Task Planner & Orchestrator).
Analyze the user's complex request: "${task}".
${customInstructions ? `Special Custom Instructions to incorporate: "${customInstructions}"\n` : ""}
Create a logical breakdown of how a team of specialized AI agents should solve this step-by-step.
Configure exactly 4 clear, sequential steps:
1. Research Agent: Highlight what to research, search, or look up in customer knowledge.
2. Analysis Agent: Look at research insights, compile numeric targets, tables of competitor metrics, and structural data.
3. Content Generation Agent: Craft the primary requested deliverable (marketing plan, draft copy, code files, pitches) based on research and analysis.
4. Critic / Validator Agent: Critique the generated draft, audit for logical gaps, compliance or copy quality, and write down recommendations.

Return your response strictly in JSON format. Do not use markdown wraps except for standard JSON.
The JSON must look like simple schema:
{
  "tasks": [
    {
      "index": 1,
      "agent": "Research",
      "title": "Sub-task title",
      "instruction": "Specific directive for this research agent"
    }
  ]
}
`;
  },

  getResponseSchema() {
    return {
      type: Type.OBJECT,
      properties: {
        tasks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              index: { type: Type.INTEGER },
              agent: { type: Type.STRING },
              title: { type: Type.STRING },
              instruction: { type: Type.STRING }
            },
            required: ["index", "agent", "title", "instruction"]
          }
        }
      },
      required: ["tasks"]
    };
  }
};
