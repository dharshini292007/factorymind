import React from "react";
import { HelpCircle, BookOpen, Bot, Cpu, Shield, FileCheck } from "lucide-react";

export function HelpDocPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto font-sans">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-2xl">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">FactoryMind AI Documentation & Manual</h1>
        <p className="text-xs text-slate-400 mt-1">Operating guide for multi-agent autonomous predictive maintenance.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-xs text-slate-300 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" /> Platform Overview
          </h2>
          <p>
            FactoryMind AI monitors factory machines by receiving sensor telemetry, predicting component failure probability, deciding maintenance actions, matching technicians from a 30-worker database, scheduling plant downtime, estimating costs, and dispatching Telegram alerts.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-cyan-400" /> The 10 Autonomous Agents
          </h2>
          <ul className="list-disc list-inside space-y-1 font-mono text-slate-200">
            <li>Agent 1: Failure Prediction Agent</li>
            <li>Agent 2: Maintenance Decision Agent</li>
            <li>Agent 3: Root Cause Analysis Agent</li>
            <li>Agent 4: Technician Assignment Agent (30-Worker DB)</li>
            <li>Agent 5: Work Order Management Agent</li>
            <li>Agent 6: Spare Parts & Inventory Agent</li>
            <li>Agent 7: Maintenance Scheduling Agent</li>
            <li>Agent 8: Cost Estimation Agent</li>
            <li>Agent 9: Notification & Reporting Agent (Telegram)</li>
            <li>Agent 10: Executive Decision Agent</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" /> Credentials & Security
          </h2>
          <p className="font-mono">
            Employee Login ID: <code className="text-cyan-400 font-bold">admin</code> | Password: <code className="text-cyan-400 font-bold">factory123</code>
          </p>
        </section>
      </div>
    </div>
  );
}
