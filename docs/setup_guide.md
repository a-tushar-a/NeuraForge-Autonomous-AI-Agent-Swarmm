# 🧭 NeuraForge Quickstart Setup Guide

This guide describes how to initialize, configure, and boot the NeuraForge multi-agent workspace locally relative to your cloud container environment.

---

## 📋 1. Prerequisites

Ensure you have the following installed on your machine:
*   **Node.js**: `v20.x` or higher (LTS recommended)
*   **npm**: `v10.x` or higher
*   **Git**: For version tracking

---

## ⚙️ 2. Environment Configuration

1.  Copy `.env.example` into a local, uncommitted `.env` file at the project root:
    ```bash
    cp .env.example .env
    ```
2.  Populate the following critical parameters inside `.env`:
    *   `GEMINI_API_KEY`: Required server-side token for agent generation pipelines.
    *   `VITE_GEMINI_API_KEY`: Client-side fallback if compiling in guest browser modes (optional).

---

## 📦 3. Installing Workspace Dependencies

Install node modules at the project root:
```bash
npm install
```
This hydrates dependencies including React 19, Tailwind CSS v4, motion, Express, and Firebase Admin components automatically.

---

## 🚀 4. Running the Development Server

Start the full-stack development environment:
```bash
npm run dev
```
This mounts the unified Express server process on **Port 3000**.
*   All frontend React asset requests are proxied dynamically with Hot Module Replacement through Vite middleware.
*   All secure API requests route seamlessly through Server endpoints in `server.ts`.

---

## 🛡️ 5. Code Quality Check & Verification

Before committing edits, confirm static types and syntax compliance by running:
```bash
npm run lint
```
To test static bundles and check node performance:
```bash
npm run build
```
This compiles assets to static files in `dist/` and compiles TypeScript servers with `esbuild` cleanly.
