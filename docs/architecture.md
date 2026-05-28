# 🏛️ Swarm Agent Cascade Architecture Specs

This document details the multi-agent orchestration architecture powering the NeuraForge platform, describing step boundaries and memory registers.

---

## 🔁 1. Pipeline Execution Flow

When a user submits a goal (e.g., "Build marketing plan for Kombucha"), NeuraForge schedules an iterative 6-agent cascade:

```
                  ┌──────────────────────┐
                  │ 1. USER PROPOSAL     │
                  └──────────┬───────────┘
                             ▼
                  ┌──────────────────────┐
                  │ 2. SUPERVISOR Agent  │ (Decomposes query into 4 distinct sub-tasks)
                  └──────────┬───────────┘
                             ▼
                  ┌──────────────────────┐
                  │ 3. RESEARCH Agent    │ (Queries knowledge base, runs external grounding)
                  └──────────┬───────────┘
                             ▼
                  ┌──────────────────────┐
                  │ 4. ANALYSIS Agent    │ (Quantifies data, structures tables, checks metrics)
                  └──────────┬───────────┘
                             ▼
                  ┌──────────────────────┐
                  │ 5. GENERATION Agent  │ (Synthesizes detailed documentation spec drafts)
                  └──────────┬───────────┘
                             ▼
                  ┌──────────────────────┐
                  │ 6. CRITIC Agent      │ (Runs validations, evaluates gaps, scores compliant state)
                  └──────────┬───────────┘
                             ▼
                  ┌──────────────────────┐
                  │ 7. EXECUTOR Agent    │ (Consolidates steps and compiles final markdown)
                  └──────────────────────┘
```

---

## 🗄️ 2. Memory Isolation Strategies

Our Cascade architecture prevents hallucination through dual-layer memory boundaries:

### A. Short-Term Shared Cache (Key-Value)
Agents write variables dynamically into a continuous JSON register during the step sequence.
*   **Context Grounding**: The Research agent updates `research_summary`.
*   **Quantitative Metrics**: The Analyst agent adds `market_data_table`.
*   **Skeptic Feedback**: The Critic commits `detected_weaknesses`.

This register is passed through each downstream node, providing perfect state context.

### B. Long-Term Embeddings (Simulated Vector Base)
The Knowledge Base supports uploading domain files. Input briefs are parsed, split, and matched using conceptual tags to ground search parameters.

---

## ⚙️ 3. Execution Control Tuning

Users can configure the following tuning flags inside the **User Profile System**:
*   **Temperature (T)**: Slide from 0.0 (Strict RAG Fact-Check) to 1.0 (Creative Strategy Recommendations).
*   **Routing Pattern**: Toggle between Sequential Serial Chains or fully Autonomous Parallel Shards.
*   **Critic Consensus Verification**: Require the Critic to flag and veto issues before compiles are compiled by the Executor.
