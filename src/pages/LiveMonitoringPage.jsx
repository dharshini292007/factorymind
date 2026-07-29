import React from "react";
import { Activity, Radio, AlertTriangle, ShieldCheck, Thermometer, Zap } from "lucide-react";
import { useWorkflow } from "../context/WorkflowContext";

export function LiveMonitoringPage() {
  const { machines } = useWorkflow();

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" /> Live Stream Telemetry
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Real-Time Sensor Telemetry Feed</h1>
          <p className="text-xs text-slate-400 mt-1">High-frequency temperature, vibration, voltage, and current streaming.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map((m) => (
          <div key={m.machineId} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-cyan-400">{m.machineId}</span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <Radio className="w-3 h-3 animate-ping" /> {m.operatingStatus}
              </span>
            </div>

            <h3 className="text-sm font-bold text-white">{m.machineName}</h3>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Temp</span>
                <span className="text-rose-400 font-bold">{m.temperature} °C</span>
              </div>
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Vibration</span>
                <span className="text-rose-400 font-bold">{m.vibration} mm/s</span>
              </div>
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Current</span>
                <span className="text-white font-bold">{m.current} A</span>
              </div>
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Risk</span>
                <span className="text-amber-400 font-bold">{m.failureRisk}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
