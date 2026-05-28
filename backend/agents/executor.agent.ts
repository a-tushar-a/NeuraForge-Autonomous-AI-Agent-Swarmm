export const ExecutorAgent = {
  name: "Executor",
  description: "Acts on Critic recommendations, performs final compilation of the unified solution artifact",

  generatePrompt(task: string, context: string, customInstruction?: string): string {
    return `You are NeuraForge's final Executor Agent.
Review the user's initial high-level task: "${task}".
Here is the progression and drafts created by the other swarm agents:
${context}

Address any improvements brought up by the Critic Agent.
${customInstruction ? `\nSPECIAL SYSTEM DIRECTIVE FOR THE EXECUTOR AGENT:
"${customInstruction}"\n` : ""}
Produce the absolute final, production-ready, beautifully structured deliverable as requested by the user.
Include elegant layout, professional copy, formatted tables if quantitative data exists, and a structured outline.
Make this extremely comprehensive, professional, and directly useful. Do not write filler placeholder text.`;
  }
};
