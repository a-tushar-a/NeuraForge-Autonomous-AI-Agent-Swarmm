# 🚀 NeuraForge Enterprise Deployment Guide

This guide describes how to deploy the restructured NeuraForge Full-Stack application seamlessly, with a focus on **Netlify Functions** and **Cloud Run Container** hosts.

---

## ☁️ 1. Deployment via Netlify (Serverless)

Our monorepo is fully configured with `netlify.toml` at the project root to redirect and rewrite router addresses seamlessly.

### ⚙️ Build Configurations (Automated)
*   **Build Command**: `npm run build`
*   **Publish Directory**: `dist`
*   **Functions Directory**: `netlify/functions`

### 🔑 Required Environmental Variables in Netlify Panel
Add the following credentials inside your Netlify site dashboard settings:
1.  `GEMINI_API_KEY`: Your secure Google AI Studio token.
2.  `VITE_GEMINI_API_KEY`: Fallback key matching client bounds.
3.  Inject any active Firebase client credentials to make Auth function instantly.

### 🌐 Rewrite Rule Pipeline
When deployed to Netlify:
*   Frontend `/index.html` matches routing.
*   Requests targeting `/api/swarm/execute` map directly to Serverless Function `/.netlify/functions/swarm-execute`!
*   Requests targeting `/api/health` map directly to `/.netlify/functions/health`!

---

## 🐳 2. Containerized Deployment (Google Cloud Run / AWS ECS)

Our application is natively compatible with standalone Docker containers:

1.  **Build Binary**: Running `npm run build` bundles the Express routing server with esbuild into a single file `dist/server.cjs`.
2.  **Mounting Port**: The built Node process listens exclusively on ingress **Port 3000** binding cleanly to interface **0.0.0.0**.
3.  **Boot Script**:
    ```bash
    npm run start
    ```
    This launches `node dist/server.cjs` which delivers static React bundles efficiently over the wire and exposes the proxy handlers instantly.
