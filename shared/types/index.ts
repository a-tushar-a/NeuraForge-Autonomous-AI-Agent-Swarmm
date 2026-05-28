export interface Document {
  id: string;
  title: string;
  content: string;
  category: "Strategy" | "Reference" | "Competitor" | "Customer" | "Other";
  createdAt: string;
  size: number;
}

export interface AgentTask {
  index: number;
  agent: "Research" | "Analysis" | "Generation" | "Critic";
  title: string;
  instruction: string;
}

export interface SwarmStep {
  agent: "Research" | "Analysis" | "Generation" | "Critic";
  title: string;
  status: "completed" | "failed";
  output: string;
  toolsUsed: string[];
  groundingUrls?: string[];
  durationMs: number;
}

export interface VectorMemoryItem {
  id: string;
  tag: string;
  value: string;
}

export interface SwarmExecutionResult {
  success: boolean;
  tasks: AgentTask[];
  steps: SwarmStep[];
  sharedMemory: Record<string, string>;
  vectorMemory: VectorMemoryItem[];
  finalArtifact: string;
  totalDurationMs: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "swarm";
  text: string;
  timestamp: string;
  isExecuting?: boolean;
  swarmResult?: SwarmExecutionResult;
}

export interface SwarmHistoryItem {
  id: string;
  task: string;
  timestamp: string;
  result: SwarmExecutionResult;
}
