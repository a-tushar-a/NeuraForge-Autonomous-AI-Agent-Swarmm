export const ResearchAgent = {
  name: "Research",
  description: "Examines documents, runs Google Search engine integrations, and compiles findings",
  
  generatePrompt(instruction: string, context: string, customInstruction?: string): string {
    return `You are NeuraForge's Research Agent.
Active Context:
${context}

Your Task:
"${instruction}"
${customInstruction ? `\nSPECIAL SYSTEM DIRECTIVE FOR THE RESEARCH AGENT:
"${customInstruction}"\n` : ""}

Provide a comprehensive, high-quality markdown response solving this specific research sub-task in detail. Integrate your natural agent expertise, cite sources or verify facts using Google Search grounding where appropriate, and keep your compiled outcome polished and complete.`;
  },

  getTools() {
    return [{ googleSearch: {} }];
  }
};
