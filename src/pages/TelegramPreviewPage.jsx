import React from "react";
import { TelegramPreview } from "../components/TelegramPreview";
import { useWorkflow } from "../context/WorkflowContext";

export function TelegramPreviewPage() {
  const { workflowResult } = useWorkflow();

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Telegram Notification Status & Preview</h1>
        <p className="text-xs text-slate-400 mt-1">
          Automated Telegram dispatch status sent by the n8n backend workflow.
        </p>
      </div>

      <TelegramPreview
        telegramMessage={workflowResult?.telegramMessage}
        telegramStatus={workflowResult?.telegramStatus}
        sentTime={workflowResult?.generatedAt}
        recipient={workflowResult?.agent4?.assignedWorker}
      />
    </div>
  );
}
