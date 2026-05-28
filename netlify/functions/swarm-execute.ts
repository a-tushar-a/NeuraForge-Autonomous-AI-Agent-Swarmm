import { executeSwarmPlan, generateMockSwarmResult } from "../../backend/services/gemini.service";

export const handler = async (event: any, context: any) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };

  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: ""
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method Not Allowed. Use POST." })
    };
  }

  let task = "";
  let documents = [];
  let customInstructions = "";
  let apiKey: string | undefined = undefined;

  try {
    const body = JSON.parse(event.body || "{}");
    task = body.task;
    documents = body.documents || [];
    customInstructions = body.customInstructions || "";
    apiKey = body.apiKey;
  } catch (err) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Invalid JSON request body." })
    };
  }

  if (!task) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "A task description is required." })
    };
  }

  const headerApiKey = event.headers?.["x-gemini-api-key"] || event.headers?.["X-Gemini-Api-Key"];
  const providedApiKey = apiKey || headerApiKey || undefined;

  try {
    const result = await executeSwarmPlan(task, documents, customInstructions, providedApiKey);
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(result)
    };
  } catch (error: any) {
    console.error("Netlify serverless function swarm-execute failure:", error);
    const mockResult = generateMockSwarmResult(task, `Serverless runtime issue: ${error.message || "Endpoint error"}. Activating fallback backup mode.`);
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(mockResult)
    };
  }
};
