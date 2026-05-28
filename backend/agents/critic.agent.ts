export const CriticAgent = {
  name: "Critic",
  description: "Runs rigorous compliance audits, finds errors, and issues corrective remarks",

  generatePrompt(instruction: string, context: string, customInstruction?: string): string {
    return `You are NeuraForge's Validator/Critic Agent.
Active Context:
${context}

Your Task:
"${instruction}"
${customInstruction ? `\nSPECIAL SYSTEM DIRECTIVE FOR THE VALIDATOR/CRITIC AGENT:
"${customInstruction}"\n` : ""}

Audit the preceding agent's materials strictly. Trace logical completeness, check security or operational alignments, and output a detailed critique list highlighting gaps alongside structured repair recommendations.`;
  }
};
