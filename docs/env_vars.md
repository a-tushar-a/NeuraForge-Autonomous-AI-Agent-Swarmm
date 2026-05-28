# 🔑 Environmental Security & Secret Key Map

This document describes the configurations and environment variables required to power NeuraForge.

---

## 🔒 1. Secrets Guide

Our architecture defaults to a full-stack configuration. Standard API tokens and connection credentials must be stored on server bounds only. Never expose sensitive, production Google AI Studio tokens to client bundles.

---

## 📂 2. Variable Matrix

| Variable Name | Environment Scope | Required | Secret Type | System Fallback / Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | Server-Side / Netlify | **Yes** | AI Engine Token | Used by `@google/genai` to synthesize response streams. |
| `VITE_GEMINI_API_KEY` | Client-Side / Vite | Only in SPA modes | Web Client Token | Standard fallback if serverless endpoints fail to locate core variables. |
| `PORT` | Container Ingress | No (Defaults to 3000) | Port Number | Bound by standard Cloud Run proxies, hardcoded internally to port 3000. |
| `NODE_ENV` | Global Runtime | No | Environment Indicator | Toggles Vite middleware hot loading vs pure static file directory routing. |

---

## 🔒 3. Local Development Security

When developing locally, values in your local `.env` are parsed automatically by `dotenv`. The `.gitignore` file contains rules to prevent committing `.env` to public github repositories.
```
# .gitignore
.env
.env.local
node_modules/
dist/
```
