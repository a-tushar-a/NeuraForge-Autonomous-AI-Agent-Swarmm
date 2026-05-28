# 🔌 NeuraForge API Specifications Reference

This document serves as the official API guide for developers integrating or auditing endpoints on the NeuraForge platform.

---

## ⚕️ 1. System Health Diagnostic

Checks that the server is active and verifies core environment statuses.

*   **Endpoint Address**: `/api/health`
*   **Method**: `GET`
*   **Response Payload (`application/json`)**:
    ```json
    {
      "status": "healthy",
      "timestamp": "2026-05-25T19:00:00Z",
      "version": "v2.0.0",
      "gemini_api": "configured"
    }
    ```

---

## 🔄 2. Swarm Execution Orchestrator

Invokes the multi-agent cascade to resolve a high-level task.

*   **Endpoint Address**: `/api/swarm/execute`
*   **Method**: `POST`
*   **Request Payload Header**: `Content-Type: application/json`
*   **Request Body**:
    ```json
    {
      "task": "Perform scaling feasibility audit for Toronto probiotic brewery",
      "documents": [
        {
          "id": "doc-1",
          "title": "EcoSpark Market Brief",
          "content": "EcoSpark retail target price is $4.50...",
          "category": "Strategy"
        }
      ],
      "customInstructions": {
        "Supervisor": "Decompose tasks step-by-step..."
      }
    }
    ```

*   **Successful Response Payload (`200 OK`)**:
    ```json
    {
      "task": "Perform scaling feasibility...",
      "tasks": [
        {
          "index": 1,
          "agent": "Supervisor",
          "title": "Plan task boundaries",
          "instruction": "Assemble parameters..."
        }
      ],
      "steps": [
        {
          "agent": "Research",
          "title": "Custom Data Grounding",
          "output": "Extracted competitive profiles...",
          "durationMs": 4250,
          "groundingUrls": []
        }
      ],
      "sharedMemory": {
        "research_notes": "Identified $4.50 retail targets..."
      },
      "vectorMemory": [
        {
          "id": "vec-1",
          "tag": "COMPETITOR",
          "value": "EcoSpark smart comparison against GT..."
        }
      ],
      "finalArtifact": "# Feasibility Assessment Summary\n...",
      "totalDurationMs": 24500
    }
    ```

*   **Error Response Payload (`500 Internal Error`)**:
    ```json
    {
      "error": "Failed to assemble agent cascade: API call to Gemini model failed."
    }
    ```
