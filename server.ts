import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import swarmRouter from "./backend/routes/swarm.routes";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API health endpoint
app.get("/api/health", (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  res.json({
    status: "ok",
    hasApiKey: !!apiKey,
    time: new Date().toISOString()
  });
});

// Modular Routes mount point
app.use("/api/swarm", swarmRouter);

// Configure Vite middleware in development or static asset hosting in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "frontend", "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NeuraForge Full-Stack Server running on http://0.0.0.0:${PORT}`);
    console.log(`SYS DIAGNOSTIC: GEMINI_API_KEY defined in process.env? ${!!process.env.GEMINI_API_KEY}`);
    console.log(`SYS DIAGNOSTIC: VITE_GEMINI_API_KEY defined in process.env? ${!!process.env.VITE_GEMINI_API_KEY}`);
  });
}

startServer();
