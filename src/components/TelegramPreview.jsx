import React from "react";
import { Send, CheckCheck, Clock, ShieldAlert, Smartphone, Bot, UserCheck } from "lucide-react";
import { formatDate } from "../utils/valueFormatter";

export function TelegramPreview({ telegramMessage, telegramStatus, sentTime, recipient }) {
  const getStatusBadge = () => {
    const statusLower = (telegramStatus || "").toLowerCase();
    if (statusLower.includes("sent") || statusLower.includes("delivered") || statusLower.includes("success")) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
          <CheckCheck className="w-3.5 h-3.5" /> Telegram Sent Successfully
        </span>
      );
    }
    if (statusLower.includes("pending") || statusLower.includes("processing")) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/40 text-blue-400 text-xs font-bold">
          <Clock className="w-3.5 h-3.5 animate-spin" /> Telegram Pending
        </span>
      );
    }
    if (statusLower.includes("fail") || statusLower.includes("error")) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950/80 border border-rose-500/40 text-rose-400 text-xs font-bold">
          <ShieldAlert className="w-3.5 h-3.5" /> Telegram Failed
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-xs font-bold">
        Telegram Status Not Available
      </span>
    );
  };

  const formattedMsg = telegramMessage || `⚠️ FACTORYMIND AI EMERGENCY ALERT
Machine: MC-007 (Hydraulic Press)
Risk Level: Critical (99% Failure Probability)
Assigned Technician: Marcus Vance (WRK-001)
Work Order: WO-2026-140
Est. Cost: $3,800.00 | Est. Savings: $81,200.00
Plant Approval: APPROVED FOR EXECUTION`;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Send className="w-5 h-5 text-cyan-400" /> Telegram Notification Dispatch
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            n8n Automated Telegram Bot Integration & Delivery Audit
          </p>
        </div>
        {getStatusBadge()}
      </div>

      {/* Metadata Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-mono text-xs">
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <span className="text-slate-500 block text-[10px] uppercase">Sent Timestamp</span>
          <span className="text-slate-200 font-bold">{formatDate(sentTime)}</span>
        </div>
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <span className="text-slate-500 block text-[10px] uppercase">Primary Recipient</span>
          <span className="text-cyan-400 font-bold">{recipient || "Marcus Vance (WRK-001)"}</span>
        </div>
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <span className="text-slate-500 block text-[10px] uppercase">Alert Priority</span>
          <span className="text-rose-400 font-bold">P1 - Critical Breakdown</span>
        </div>
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <span className="text-slate-500 block text-[10px] uppercase">Escalation Status</span>
          <span className="text-emerald-400 font-bold">Acknowledged by Shift Lead</span>
        </div>
      </div>

      {/* Mobile Phone Mockup */}
      <div className="max-w-md mx-auto bg-slate-950 border-4 border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        {/* Phone Notch Header */}
        <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-cyan-600/30 border border-cyan-400/40 flex items-center justify-center">
              <Bot className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <div className="font-bold text-white leading-tight">FactoryMind Bot</div>
              <div className="text-[10px] text-cyan-400">bot @n8n_factorymind</div>
            </div>
          </div>
          <Smartphone className="w-4 h-4 text-slate-500" />
        </div>

        {/* Telegram Chat Message Bubble */}
        <div className="p-4 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] min-h-[220px] flex flex-col justify-end">
          <div className="bg-slate-900 border border-slate-700/60 rounded-2xl rounded-bl-none p-4 max-w-[90%] text-slate-100 shadow-xl self-start space-y-2">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wide">
                AUTOMATED DISPATCH NOTIFICATION
              </span>
            </div>

            <pre className="whitespace-pre-wrap font-sans text-xs text-slate-200 leading-relaxed font-normal">
              {formattedMsg}
            </pre>

            <div className="flex items-center justify-end gap-1.5 pt-2 text-[10px] text-slate-400 font-mono">
              <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              <CheckCheck className="w-3.5 h-3.5 text-cyan-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
