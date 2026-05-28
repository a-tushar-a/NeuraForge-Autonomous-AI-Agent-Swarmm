# 🛠️ NeuraForge System Tech Stack Architecture

Welcome to the **NeuraForge Tech Stack Documentation**. This document provides an exhaustive structural breakdown of the high-performance full-stack technologies powering our multi-agent autonomous swarm workspace.

---

## 📌 Architecture Overview

NeuraForge uses a unified **Express + Vite Full-Stack Enterprise Monorepo** configuration. It is built to maintain maximum client performance, absolute security of API keys behind proxy boundaries, and instant high-fidelity synchronization with Firebase.

```
                  ┌────────────────────────────────────────┐
                  │          NEURAFORGE CLIENT             │
                  │   React 19 + Tailwind v4 + Motion       │
                  └───────────────────┬────────────────────┘
                                      │
            ┌─────────────────────────┼─────────────────────────┐
            │ (API Ingestion Proxy)   │ (Auth & Data Streams)   │
            ▼                         ▼                         ▼
┌───────────────────────┐ ┌───────────────────────┐ ┌───────────────────────┐
│     EXPRESS SERVER    │ │     FIREBASE AUTH     │ │  FIRESTORE DATABASE   │
│   Gemini Agent Proxy  │ │  Identity & Sessions  │ │   NoSQL Cloud Store   │
│   (Port 3000 Ingress) │ │   Google Providers    │ │    Secure Rulesets    │
└───────────┬───────────┘ └───────────────────────┘ └───────────────────────┘
            │
            ▼
┌───────────────────────┐
│   GOOGLE GEMINI AI    │
│  @google/genai SDK    │
└───────────────────────┘
```

---

## 💻 1. Core Development & Runtime Specifications

Our environment enforces strict, fast compilation and high-performance runtime virtualization:

*   **Runtime Engine**: Node.js running inside secure Cloud Run application containers (local and staging).
*   **Compile Layer**: **TypeScript (~v5.8.2)** ensuring typed props, schema checks, and static compile-time safety.
*   **Hot Module Replacement & Bundler**: **Vite (v6.2.3)**, featuring optimized asset compilation.
*   **Execution Wrappers**:
    *   **Development**: `tsx` (TypeScript Execution) for instant, compiler-less server startups.
    *   **Production Bundler**: `esbuild (v0.25.0)` compiling server routing and assets into a lightweight, standalone CommonJS binary (`dist/server.cjs`) to minimize file I/O latency.

---

## 🔌 2. Back-End Service Layer (Server-Side Engine)

All secure data transfers, AI analytics, and static asset distribution are orchestrated in `/backend` and `server.ts`:

*   **Web Server Framework**: **Express (v4.21.2)**
    *   Configured on standard container-ingress **Port 3000** binding to **Host 0.0.0.0**.
    *   Embeds dynamic Vite middleware in development mode and switches automatically to optimized static-file delivery in production modes.
*   **Artificial Intelligence Integrations**: **`@google/genai` (v2.4.0)**
    *   Pioneers the next-generation, high-speed unified SDK for interacting with Gemini models.
    *   Executes secure Agent Swarm simulation and trace generation entirely server-side.
*   **Agent Pipeline Shards**:
    *   Separated modular agent files (Supervisor, Research, Analysis, Content, Critic, Executor) executing pipeline steps iteratively.
*   **Environment & Secret Security**: **`dotenv` (v17.2.3)**
    *   Isolates raw API tokens, system credentials, and deployment urls from the browser client-side, mitigating credential leaks.

---

## 🎨 3. Front-End Core & Visual Architecture

An eye-pleasant, high-contrast visual dashboard modeled with human-centered, responsive dark interfaces:

*   **Foundation Library**: **React (v19.0.1)** and **React DOM (v19.0.1)**
    *   Leverages modern functional declaration hooks (`useState`, `useEffect`, `useRef`, `useContext`) to construct stable, lightweight component rendering lifecycles.
*   **CSS Engine**: **Tailwind CSS (v4.1.14)**
    *   Integrates the blazing fast, native Rust-based compile pipeline via `@tailwindcss/vite` plugin compilation.
    *   Utilizes a deep charcoal-and-indigo dark visual theme featuring comfortable line density, balanced padding, and beautiful spatial negative layout ratios.
*   **Motion & Gestures**: **`motion` (v12.23.24)**
    *   Supports hardware-accelerated dashboard transition curves, micro-interactions, modal flyouts, and staggered list entries.
*   **Icons Framework**: **`lucide-react` (v0.546.0)**
    *   Delivers crisp, clean vector-based layout representation throughout menus, control toggles, alerts, and system state nodes.

---

## 🗄️ 4. Persistent Database & Authentication Matrix

Our application relies on a fully provisioned backend architecture to store logs and manage accounts:

*   **Database**: **Firebase Firestore**
    *   Real-time Document NoSQL database utilizing customized server rules.
    *   Stores core structural records such as `users/{userId}` (for developer profiles) and `documents/{docId}` (for RAG knowledge indexing).
*   **Identity Provisioner**: **Firebase Authentication**
    *   Secures access control. It handles standard Email/Password accounts alongside active Google sign-in popups.
*   **Storage Fallback Mode**:
    *   Maintains a temporary client memory layer (`sessionStorage` and `localStorage`) that enables guest accounts to test features without immediate Firebase account creation.

---

## 📂 5. Restructured Enterprise Architecture / Layout

The NeuraForge workspace is laid out in a clean, unified enterprise monorepo:

```
NeuraForge/
│
├── /frontend/                         # 💻 Frontend Core
│   ├── src/                           
│   │   ├── components/                # Reusable UI widgets and layout cards
│   │   │   ├── AgentStatus.tsx        # Swarm sequence visual tracker
│   │   │   ├── AuthScreen.tsx         # Firebase Authentication screen
│   │   │   ├── ChatInterface.tsx      # Multi-agent continuous conversation
│   │   │   ├── DocumentManager.tsx    # RAG knowledge base attachments file manager
│   │   │   ├── ExecutionTracer.tsx    # Tracing viewer & final output screen
│   │   │   └── UserProfile.tsx        # Advanced profile options workspace
│   │   ├── services/                  # Clean modular service folder
│   │   │   └── firebase/              # Consolidated Firebase connections logic
│   │   │       ├── auth.service.ts    
│   │   │       └── firebase.config.ts 
│   │   ├── types/                     # Typed frontend schemas
│   │   ├── index.css                  # Global Tailwind imports
│   │   ├── App.tsx                    # React client workspace controller dashboard
│   │   └── main.tsx                   # React mount target
│   └── public/                        # Public static assets
│
├── /backend/                          # 🔌 Backend Enterprise Service Orchestration
│   ├── agents/                        # Isolated, modular agents processing files
│   │   ├── supervisor.agent.ts        # Direct sub-task planner supervisor
│   │   ├── research.agent.ts          # External search grounded research agent
│   │   ├── analysis.agent.ts          # Metric evaluative quantifier analyst agent
│   │   ├── content.agent.ts           # Spec draft copywriter agent
│   │   ├── critic.agent.ts            # Consensus and gatekeeper validator critic agent
│   │   └── executor.agent.ts          # Final review and deliverable compiler agent
│   ├── controllers/                   # Swarm controller request parser
│   ├── routes/                        # Modular router endpoints map
│   ├── services/                      # Grounded Gemini connection service
│   └── utils/                         # Helper formatting methods
│
├── /shared/                           # 📦 Shared Schema Layer
│   ├── types/                         # Shared model TypeScript contracts
│   └── constants/                     # Centralized versioning values
│
├── /netlify/                          # ☁️ Netlify Deployment Configs
│   └── functions/                     
│       ├── swarm-execute.ts           # Swarm execution serverless dispatch
│       └── health.ts                  # Production endpoint diagnostics monitor
│
└── config/                            # Platform configuration stubs
```
