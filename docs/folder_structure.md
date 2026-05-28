# 📂 NeuraForge Modular Directory Blueprint

This document explains our structural layout, mapping files and folders exactly to help developers navigate the restructured NeuraForge monorepo.

---

## 🏗️ Core Directory Hierarchy

The workspace is organized into four main layers:

```
NeuraForge/
│
├── 💻 /frontend/                      # Client React Dashboard Workspace
├── 🔌 /backend/                       # Server-Side Agent Orchestrator Workspace
├── 📦 /shared/                        # Type Contracts and Shared Constants
└── ☁️ /netlify/                       # Serverless Hosting Enablers & Redirects
```

---

## 🔍 Module Descriptions

### 1. `/frontend`
Holds all client UI code. Built with React 19, Tailwind CSS v4, Lucide Icons, and Motion transitions.
*   `src/components/`: Modular, decoupled dashboard panels. Holds `AgentStatus.tsx`, `AuthScreen.tsx`, `ChatInterface.tsx`, `DocumentManager.tsx`, `ExecutionTracer.tsx`, and `UserProfile.tsx`.
*   `src/services/firebase/`: Isolated directory handling client sign-ins, state listeners, and Firebase config files.
*   `src/types/`: Resolves schema mapping for state components.

### 2. `/backend`
Hosts the multi-agent orchestration engines. Encapsulates all Gemini generation steps.
*   `agents/`: Isolated, specialized agent profiles. Modulates prompts, tools, and rules for Supervisor, Research, Analyst, Copywriting Content, Critic, and Executor nodes.
*   `controllers/`: Validates API requests cleanly.
*   `services/`: Instantiates `@google/genai` clients and runs step cascades.
*   `routes/`: Directs API routing.

### 3. `/shared`
Central state contracts.
*   `types/`: Centralized interfaces like `Document`, `ChatMessage`, and `SwarmExecutionResult` used by both frontend and backend to guarantee static type safety.
*   `constants/`: Shared constant tags.

### 4. `/netlify/functions`
Implements Netlify Functions matching server configurations.
*   `swarm-execute.ts`: Routes API POST payloads to the agent pipelines.
*   `health.ts`: Diagnostic checkpoint returning current status.
