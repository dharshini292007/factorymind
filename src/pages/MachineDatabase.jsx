import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HardDrive, Search, Filter, Play, Activity, AlertTriangle, CheckCircle2, ChevronRight, X, Wrench, Shield, Thermometer, Radio } from "lucide-react";
import { useWorkflow } from "../context/WorkflowContext";

export function MachineDatabase() {
  const { machines } = useWorkflow();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [riskFilter, setRiskFilter] = useState("All");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'table'
  const [selectedMachine, setSelectedMachine] = useState(null);

  const navigate = useNavigate();

  const filteredMachines = machines.filter((m) => {
    const matchesSearch =
      m.machineId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.machineName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || m.operatingStatus === statusFilter;
    const matchesRisk = riskFilter === "All" || m.riskLevel === riskFilter;
    return matchesSearch && matchesStatus && matchesRisk;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-2xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <HardDrive className="w-3.5 h-3.5" /> 10 Monitored Industrial Units
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Machine Database & Telemetry Directory</h1>
          <p className="text-xs text-slate-400 mt-1">Real-time sensor monitoring, risk diagnostics and maintenance history.</p>
        </div>

        <button
          onClick={() => navigate("/run-analysis")}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2"
        >
          <Play className="w-4 h-4 fill-current" /> Run Complete AI Analysis
        </button>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search machine ID, name, or department..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 focus:outline-none text-xs"
            >
              <option value="All">All Statuses</option>
              <option value="Running">Running</option>
              <option value="Warning">Warning</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Risk:</span>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 focus:outline-none text-xs"
            >
              <option value="All">All Risk Levels</option>
              <option value="Low">Low Risk</option>
              <option value="Warning">Warning</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-1 text-xs rounded font-semibold transition-colors ${viewMode === "grid" ? "bg-blue-600 text-white" : "text-slate-400"}`}
            >
              Grid View
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1 text-xs rounded font-semibold transition-colors ${viewMode === "table" ? "bg-blue-600 text-white" : "text-slate-400"}`}
            >
              Table View
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMachines.map((m) => {
            let riskBadge = "bg-emerald-950 text-emerald-300 border-emerald-500/40";
            if (m.riskLevel === "Warning") riskBadge = "bg-amber-950 text-amber-300 border-amber-500/40";
            if (m.riskLevel === "Critical") riskBadge = "bg-rose-950 text-rose-300 border-rose-500/50 animate-pulse";

            return (
              <div
                key={m.machineId}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between hover:border-slate-700 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-3">
                    <span className="text-xs font-mono font-bold text-cyan-400">{m.machineId}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${riskBadge}`}>
                      {m.riskLevel} Risk ({m.failureRisk}%)
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white group-hover:text-cyan-300 transition-colors mb-1">
                    {m.machineName}
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">{m.machineType} • {m.department}</p>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-4">
                    <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Temperature</span>
                      <span className="text-white font-bold">{m.temperature} °C</span>
                    </div>
                    <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Vibration</span>
                      <span className="text-white font-bold">{m.vibration} mm/s</span>
                    </div>
                    <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Current</span>
                      <span className="text-white font-bold">{m.current} A</span>
                    </div>
                    <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Health Score</span>
                      <span className="text-amber-400 font-bold">{m.healthScore} / 100</span>
                    </div>
                  </div>

                  <div className="text-xs text-slate-300 space-y-1 mb-4">
                    <div><span className="text-slate-500">Predicted Comp:</span> <strong className="text-white">{m.predictedComponent}</strong></div>
                    <div><span className="text-slate-500">Assigned Tech:</span> <span>{m.assignedWorker}</span></div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                  <button
                    onClick={() => setSelectedMachine(m)}
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => navigate("/run-analysis")}
                    className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Run Analysis
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase">
                <th className="py-3 px-3">Machine ID</th>
                <th className="py-3 px-3">Machine Name</th>
                <th className="py-3 px-3">Department</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Temp / Vib</th>
                <th className="py-3 px-3">Failure Risk</th>
                <th className="py-3 px-3">Health</th>
                <th className="py-3 px-3">Assigned Worker</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {filteredMachines.map((m) => (
                <tr key={m.machineId} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-bold text-cyan-400">{m.machineId}</td>
                  <td className="py-3 px-3 font-bold text-white font-sans">{m.machineName}</td>
                  <td className="py-3 px-3 text-slate-300 font-sans">{m.department}</td>
                  <td className="py-3 px-3 font-sans font-bold">{m.operatingStatus}</td>
                  <td className="py-3 px-3 text-slate-200">{m.temperature}°C / {m.vibration}mm/s</td>
                  <td className="py-3 px-3 font-bold text-rose-400">{m.failureRisk}%</td>
                  <td className="py-3 px-3 text-amber-400 font-bold">{m.healthScore}</td>
                  <td className="py-3 px-3 text-slate-300 font-sans">{m.assignedWorker}</td>
                  <td className="py-3 px-3 text-right font-sans space-x-2">
                    <button
                      onClick={() => setSelectedMachine(m)}
                      className="px-2.5 py-1 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-bold"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => navigate("/run-analysis")}
                      className="px-2.5 py-1 rounded bg-blue-600 text-white hover:bg-blue-500 text-xs font-bold"
                    >
                      Analyze
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Machine Detail Drawer Modal */}
      {selectedMachine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-cyan-400">{selectedMachine.machineId}</span>
                <span className="text-lg font-bold text-white">{selectedMachine.machineName}</span>
              </div>
              <button
                onClick={() => setSelectedMachine(null)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Manufacturer</span>
                <span className="text-white font-bold">{selectedMachine.manufacturer}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Plant Location</span>
                <span className="text-white font-bold">{selectedMachine.plantLocation}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Operating Status</span>
                <span className="text-emerald-400 font-bold">{selectedMachine.operatingStatus}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Failure Risk</span>
                <span className="text-rose-400 font-bold">{selectedMachine.failureRisk}%</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Installation Date:</span>
                <span className="text-white font-mono">{selectedMachine.installationDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Last Maintenance:</span>
                <span className="text-white font-mono">{selectedMachine.lastMaintenanceDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Next Scheduled Maintenance:</span>
                <span className="text-cyan-400 font-mono font-bold">{selectedMachine.nextMaintenanceDate}</span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={() => setSelectedMachine(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-bold"
              >
                Close Drawer
              </button>
              <button
                onClick={() => { setSelectedMachine(null); navigate("/run-analysis"); }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Run Complete Analysis
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
