import React from "react";
import { Clock, Wrench, CheckCircle2, ShieldCheck } from "lucide-react";

export function MaintenanceHistoryPage() {
  const auditLogs = [
    { id: "LOG-99201", machine: "MC-007 (Hydraulic Press)", wo: "WO-2026-140", tech: "Marcus Vance", type: "Emergency Predictive", date: "2026-07-28", status: "Approved" },
    { id: "LOG-99188", machine: "MC-002 (Air Compressor)", wo: "WO-2026-102", tech: "Robert Taylor", type: "Preventive Seal Swap", date: "2026-07-27", status: "Completed" },
    { id: "LOG-99174", machine: "MC-005 (Robotic Welding)", wo: "WO-2026-115", tech: "Alexei Romanov", type: "Gearbox Realignment", date: "2026-07-25", status: "Completed" },
    { id: "LOG-99150", machine: "MC-003 (CNC Milling)", wo: "WO-2026-074", tech: "Carlos Mendez", type: "Spindle Calibration", date: "2026-07-20", status: "Completed" },
    { id: "LOG-99120", machine: "MC-010 (Generator)", wo: "WO-2026-109", tech: "Kenji Sato", type: "Fuel Injector Clean", date: "2026-07-15", status: "Completed" }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Plant Maintenance Audit Log</h1>
        <p className="text-xs text-slate-400 mt-1">Historical maintenance work orders executed across plant sectors.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-x-auto">
        <table className="w-full text-left text-xs font-sans">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase">
              <th className="py-3 px-3">Log ID</th>
              <th className="py-3 px-3">Target Machine</th>
              <th className="py-3 px-3">Work Order</th>
              <th className="py-3 px-3">Assigned Tech</th>
              <th className="py-3 px-3">Maintenance Type</th>
              <th className="py-3 px-3">Execution Date</th>
              <th className="py-3 px-3">Audit Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {auditLogs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-3 px-3 font-bold text-cyan-400">{log.id}</td>
                <td className="py-3 px-3 text-white font-sans">{log.machine}</td>
                <td className="py-3 px-3 text-amber-400">{log.wo}</td>
                <td className="py-3 px-3 text-slate-300 font-sans">{log.tech}</td>
                <td className="py-3 px-3 text-slate-300 font-sans">{log.type}</td>
                <td className="py-3 px-3 text-slate-400">{log.date}</td>
                <td className="py-3 px-3 font-bold text-emerald-400 font-sans">{log.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
