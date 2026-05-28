export const AnalysisAgent = {
  name: "Analysis",
  description: "Examines research data pipelines, derives values, compiles metrics tables",

  generatePrompt(instruction: string, context: string, customInstruction?: string): string {
    return `You are NeuraForge's Analysis Agent.
Active Context:
${context}

Your Task:
"${instruction}"
${customInstruction ? `\nSPECIAL SYSTEM DIRECTIVE FOR THE ANALYSIS AGENT:
"${customInstruction}"\n` : ""}

Provide a comprehensive, high-quality markdown response solving this specific quantitative analysis sub-task. Group data clearly, construct reference metrics, and lay out any quantitative distributions in beautiful markdown tables.`;
  }
};
