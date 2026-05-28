# 🌌 NeuraForge: Autonomous AI Agent Swarm Workspace

NeuraForge is an enterprise-grade SaaS workspace orchestrating high-performance, autonomous, multi-agent AI swarms. Built with deep, responsive visual workspaces, type-safe API routing, and dedicated vector memory indexes, NeuraForge enables multi-agent pipelines grounded with real-time browser searching and domain knowledge databases.

---

## 🚀 Key Highlights

*   **⚡ Cascade Orchestration Pipeline**: Initiates a structured 6-agent lifecycle (Supervisor ➔ Research ➔ Analyst ➔ Copywriter ➔ Critic ➔ Executor) to decompose, verify, audit, and compile comprehensive enterprise deliverables.
*   **📂 Structured Monorepo Topology**: Fully separated, clean directories (`/frontend`, `/backend`, `/shared`, `/netlify/functions`) representing pristine industry standards.
*   **🔥 Dual-Backed Identity Provisioning**: Leverages secure Firebase Authentication for credentials alongside instant, responsive fallback simulation modes for guests.
*   **🔒 Strict API Key Security Boundaries**: Keep secrets secured. Multi-agent logic runs entirely backend-side via an Express API proxy or Netlify Serverless Functions seamlessly.
*   **🛠️ High-Performance Engine Specs**: Developed using React 19, Tailwind CSS v4, Motion transitions, Express, next-generation TypeScript, Vite, and Google's official `@google/genai` model client.

---

## 🛠️ Tech Stack & Directory Mapping

For a comprehensive technical specifications breakdown, please consult `/tech-stack/README.md`.

```
NeuraForge/
│
├── /frontend/                         # 💻 Frontend Core
│   └── src/                           
│       ├── components/                # Modular, decoupled UI panels
│       │   ├── AgentStatus.tsx        # Swarm sequence visual tracker
│       │   ├── AuthScreen.tsx         # Firebase Authentication screen
│       │   ├── ChatInterface.tsx      # Multi-agent continuous conversation
│       │   ├── DocumentManager.tsx    # RAG knowledge base attachments file manager
│       │   ├── ExecutionTracer.tsx    # Tracing viewer & final output screen
│       │   └── UserProfile.tsx        # Advanced profile options workspace
│       ├── services/firebase/         # Clean modular Firebase connections logic
│       └── App.tsx                    # React client workspace controller dashboard
│
├── /backend/                          # 🔌 Backend Enterprise Service Orchestration
│   ├── agents/                        # Modular processing step executors
│   ├── controllers/                   # Swarm controller request validation
│   └── services/gemini.service.ts     # Grounded Gemini connection service
│
├── /shared/                           # 📦 Shared Schema Layer
│   └── types/index.ts                 # Shared model TypeScript contracts
│
└── /netlify/functions/                # ☁️ Netlify Deployment Configs
```

---

## 🧭 Getting Started

### 📋 Prerequisites
*   **Node.js**: `v20.x` or higher
*   **npm**: `v10.x` or higher

### ⚙️ Quick Installation
1.  Clone the repository and install workspace node modules:
    ```bash
    npm install
    ```
2.  Set up your local environmental secrets in `.env`:
    ```bash
    cp .env.example .env
    ```
3.  Boot the integrated Express development server:
    ```bash
    npm run dev
    ```
This runs the full-stack system on **Port 3000** with hot-loading frontend assets and proxy APIs!

---

## 📖 Complete Developer Handbooks

Find extensively detailed platform documentation inside `/docs/`:
1.  **[🧭 Installation Setup Guide](./docs/setup_guide.md)**: Master local configurations, dependencies, and testing rules.
2.  **[🚀 Enterprise Deployment](./docs/deployment_guide.md)**: Rules for staging deployments on Netlify Serverless or container host Cloud Run.
3.  **[🏛️ Agent Swarm Architecture](./docs/architecture.md)**: Comprehensive deep-dive on agent roles, shared KV stores, and custom tuning sliders.
4.  **[🔌 API Specifications Index](./docs/api.md)**: Endpoint schemas, required request properties, and payload examples.
5.  **[🔑 Environmental Variables Guide](./docs/env_vars.md)**: Secret storage parameters and secure fallbacks.
6.  **[📂 Modular Directory Blueprint](./docs/folder_structure.md)**: Full-scale exploration of modules and directory allocations.
