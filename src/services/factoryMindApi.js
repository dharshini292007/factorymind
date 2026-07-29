import { normalizeWorkflowResponse } from "../utils/normalizeWorkflowResponse";

const DEFAULT_WEBHOOK_URL = "https://dharshini02.app.n8n.cloud/webhook/predictive-maintenance-agent/browser";

export const getWebhookUrl = () => {
  return import.meta.env.VITE_N8N_WEBHOOK_URL || DEFAULT_WEBHOOK_URL;
};

export async function runPredictiveMaintenanceWorkflow(sensorPayload, options = {}) {
  const url = getWebhookUrl();
  const timeoutMs = options.timeout || 45000;
  const maxRetries = options.retries !== undefined ? options.retries : 1;

  let attempt = 0;
  let lastError = null;

  while (attempt <= maxRetries) {
    try {
      attempt++;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(sensorPayload),
        signal: controller.signal
      });

      clearTimeout(timer);

      if (!response.ok) {
        throw new Error(`n8n Webhook returned HTTP error status ${response.status}: ${response.statusText}`);
      }

      const text = await response.text();
      let rawJson;
      try {
        rawJson = text ? JSON.parse(text) : {};
      } catch (jsonErr) {
        throw new Error("Failed to parse n8n webhook response as valid JSON.");
      }

      const normalized = normalizeWorkflowResponse(rawJson, sensorPayload);
      if (!normalized) {
        throw new Error("Received empty or un-parseable workflow response structure.");
      }

      return {
        success: true,
        data: normalized,
        raw: rawJson
      };
    } catch (err) {
      lastError = err;
      if (err.name === "AbortError") {
        lastError = new Error(`Request timed out after ${timeoutMs / 1000}s. Please check n8n workflow execution status.`);
      }
      if (attempt <= maxRetries) {
        await new Promise((res) => setTimeout(res, 2000));
      }
    }
  }

  return {
    success: false,
    error: lastError?.message || "Unable to reach n8n production webhook endpoint.",
    fallbackData: normalizeWorkflowResponse({}, sensorPayload)
  };
}
