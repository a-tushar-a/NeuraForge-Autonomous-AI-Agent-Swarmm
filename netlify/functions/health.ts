export const handler = async (event: any, context: any) => {
  const apiKeyExists = !!(process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY);
  
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify({
      status: "ok",
      hasApiKey: apiKeyExists,
      environment: "netlify-serverless-function",
      timestamp: new Date().toISOString()
    })
  };
};
