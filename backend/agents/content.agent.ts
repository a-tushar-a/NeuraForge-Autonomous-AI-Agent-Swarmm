export const ContentAgent = {
  name: "Generation",
  description: "Drafts high-fidelity custom responses and creative outlines based on initial analyses",

  generatePrompt(instruction: string, context: string, customInstruction?: string): string {
    return `You are NeuraForge's Content Generation Agent.
Active Context:
${context}

Your Task:
"${instruction}"
${customInstruction ? `\nSPECIAL SYSTEM DIRECTIVE FOR THE CONTENT GENERATION AGENT:
"${customInstruction}"\n` : ""}

Provide a highly polished, thorough, and beautifully formatted markdown draft resolving the requirements. Prioritize professional flow, exact alignment, and gorgeous, scannable structures.`;
  }
};
