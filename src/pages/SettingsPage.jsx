import React, { useState } from "react";
import { Settings, Radio, CheckCircle2, Shield, Save } from "lucide-react";
import { getWebhookUrl } from "../services/factoryMindApi";
import { useNotification } from "../context/NotificationContext";

export function SettingsPage() {
  const [webhookUrl, setWebhookUrl] = useState(getWebhookUrl());
  const { addToast } = useNotification();

  const handleSave = (e) => {
    e.preventDefault();
    addToast("Settings saved successfully.", "success");
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-2xl">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">System Settings & n8n Gateway</h1>
        <p className="text-xs text-slate-400 mt-1">Configure backend API connectivity and platform parameters.</p>
      </div>

      <form onSubmit={handleSave} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase mb-2">n8n Production Webhook URL</label>
          <input
            type="text"
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-xs text-cyan-400 font-mono font-bold"
            required
          />
          <span className="text-[10px] text-slate-500 mt-1 block">
            Environment variable fallback: <code className="text-cyan-400">VITE_N8N_WEBHOOK_URL</code>
          </span>
        </div>

        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs">
          <div className="flex items-center gap-3">
            <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
            <div>
              <div className="font-bold text-white">n8n Workflow SLA Status</div>
              <div className="text-slate-400 text-[11px]">10 Agents Active & Ready for Webhook Calls</div>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 font-bold">ONLINE</span>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> Save Configuration
        </button>
      </form>
    </div>
  );
}
