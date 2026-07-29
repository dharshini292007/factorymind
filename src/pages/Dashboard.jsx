import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  HardDrive,
  Users,
  Wrench,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Play,
  Cpu,
  Clock,
  ArrowRight,
  ShieldCheck,
  Zap,
  Radio,
  FileCheck
} from "lucide-react";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import { useWorkflow } from "../context/WorkflowContext";

export function Dashboard() {
  const { machines, workers, reportHistory } = useWorkflow();
  const [selectedMachineId, setSelectedMachineId] = useState("MC-007");
  const navigate = useNavigate();

  const selectedMachine = machines.find((m) => m.machineId === selectedMachineId) || machines[6];

  // Top KPI Stats
  const totalMachines = machines.length;
  const runningMachines = machines.filter((m) => m.operatingStatus === "Running").length;
  const warningMachines = machines.filter((m) => m.operatingStatus === "Warning").length;
  const criticalMachines = machines.filter((m) => m.operatingStatus === "Critical").length;
  const activeAlerts = machines.filter((m) => m.activeAlert !== "None").length;
  const totalWorkers = workers.length;
  const availableWorkers = workers.filter((w) => w.currentAvailability === "Available").length;
  const assignedWorkers = workers.filter((w) => w.currentAvailability === "Assigned" || w.currentAvailability === "Working").length;

  // Chart Mock Data Series
  const tempTrendData = [
    { time: "00:00", MC007: 74, MC002: 80, MC005: 82 },
    { time: "04:00", MC007: 78, MC002: 81, MC005: 85 },
    { time: "08:00", MC007: 86, MC002: 83, MC005: 87 },
    { time: "12:00", MC007: 94, MC002: 84, MC005: 88 },
    { time: "16:00", MC007: 98, MC002: 84, MC005: 89 },
    { time: "20:00", MC007: 96, MC002: 82, MC005: 87 }
  ];

  const vibrationTrendData = [
    { time: "00:00", MC007: 4.2, MC001: 3.0, MC010: 7.0 },
    { time: "04:00", MC007: 6.8, MC001: 3.1, MC010: 7.5 },
    { time: "08:00", MC007: 9.4, MC001: 3.2, MC010: 8.2 },
    { time: "12:00", MC007: 11.2, MC001: 3.2, MC010: 8.6 },
    { time: "16:00", MC007: 12.4, MC001: 3.2, MC010: 8.9 }
  ];

  const currentTrendData = [
    { time: "00:00", amps: 18.2 },
    { time: "04:00", amps: 19.5 },
    { time: "08:00", amps: 22.1 },
    { time: "12:00", amps: 24.8 },
    { time: "16:00", amps: 24.2 }
  ];

  const statusPieData = [
    { name: "Running", value: runningMachines, color: "#10b981" },
    { name: "Warning", value: warningMachines, color: "#f59e0b" },
    { name: "Critical", value: criticalMachines, color: "#ef4444" }
  ];

  const shiftWorkerData = [
    { shift: "Morning Shift", Total: 10, Available: 5, Assigned: 4, OnLeave: 1 },
    { shift: "Evening Shift", Total: 10, Available: 7, Assigned: 2, OnLeave: 1 },
    { shift: "Night Shift", Total: 10, Available: 6, Assigned: 4, OnLeave: 0 }
  ];

  const costVsSavingsData = [
    { month: "Jan", Cost: 12000, Savings: 48000 },
    { month: "Feb", Cost: 9500, Savings: 62000 },
    { month: "Mar", Cost: 14000, Savings: 55000 },
    { month: "Apr", Cost: 8000, Savings: 71000 },
    { month: "May", Cost: 11000, Savings: 69000 },
    { month: "Jun", Cost: 7500, Savings: 78000 },
    { month: "Jul", Cost: 3800, Savings: 81200 }
  ];

  const kpiCard = (title, val, change, isGood, icon, sub, onClick) => (
    <div
      onClick={onClick}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl hover:border-slate-700 transition-all cursor-pointer group"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-slate-400">{title}</span>
        <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 group-hover:text-white transition-colors">
          {icon}
        </div>
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-extrabold text-white font-mono">{val}</span>
        <span className={`text-xs font-bold flex items-center gap-0.5 ${isGood ? "text-emerald-400" : "text-rose-400"}`}>
          {isGood ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {change}
        </span>
      </div>
      <span className="text-[10px] text-slate-500 block mt-1">{sub}</span>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" /> Command Center Live Telemetry
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Plant Operations Overview</h1>
          <p className="text-xs text-slate-400 mt-1">
            Monitoring 10 Industrial Machines & 30 Maintenance Specialists with n8n Autonomous Workflow.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/run-analysis")}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <Play className="w-4 h-4 fill-current" /> Run Complete 10-Agent Analysis
          </button>
        </div>
      </div>

      {/* Top 12 KPI Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {kpiCard("Total Machines", totalMachines, "+0%", true, <HardDrive className="w-4 h-4" />, "10 Monitored Units", () => navigate("/machines"))}
        {kpiCard("Running", runningMachines, "+60%", true, <CheckCircle2 className="w-4 h-4 text-emerald-400" />, "Optimal State", () => navigate("/machines"))}
        {kpiCard("Warning", warningMachines, "-10%", false, <AlertTriangle className="w-4 h-4 text-amber-400" />, "Requires Audit", () => navigate("/machines"))}
        {kpiCard("Critical", criticalMachines, "High Risk", false, <AlertTriangle className="w-4 h-4 text-rose-400" />, "Immediate Action", () => navigate("/machines"))}
        {kpiCard("Active Alerts", activeAlerts, "+2", false, <Activity className="w-4 h-4 text-rose-400" />, "Tickets Raised", () => navigate("/live-monitoring"))}
        {kpiCard("Maintenance Pending", 3, "Normal", true, <Wrench className="w-4 h-4" />, "WO Dispatched", () => navigate("/execution-center"))}
        {kpiCard("Total Workers", totalWorkers, "3 Shifts", true, <Users className="w-4 h-4" />, "30 Certified Techs", () => navigate("/workers"))}
        {kpiCard("Workers Available", availableWorkers, "73%", true, <Users className="w-4 h-4 text-emerald-400" />, "Ready for Dispatch", () => navigate("/workers"))}
        {kpiCard("Workers Assigned", assignedWorkers, "20%", true, <Users className="w-4 h-4 text-blue-400" />, "Active Work Orders", () => navigate("/workers"))}
        {kpiCard("Work Orders Open", 4, "-1", true, <FileCheck className="w-4 h-4" />, "WO-2026-140 Lead", () => navigate("/final-report"))}
        {kpiCard("Est. Cost Saved", "$81,200", "+14%", true, <DollarSign className="w-4 h-4 text-emerald-400" />, "Preventive Savings", () => navigate("/report-history"))}
        {kpiCard("n8n Workflow SLA", "100%", "Online", true, <Cpu className="w-4 h-4 text-cyan-400" />, "10 Agents Active", () => navigate("/execution-center"))}
      </div>

      {/* 10-Machine Plant Risk Heatmap */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" /> Plant Risk Heatmap (MC-001 to MC-010)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Click any machine to inspect live telemetry and trigger agent workflow.</p>
          </div>
          <span className="text-xs text-slate-500 font-mono">10 Machines</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {machines.map((m) => {
            const isSelected = m.machineId === selectedMachineId;
            let bg = "bg-emerald-950/40 border-emerald-500/30 text-emerald-300";
            if (m.riskLevel === "Warning") bg = "bg-amber-950/40 border-amber-500/30 text-amber-300";
            if (m.riskLevel === "Critical") bg = "bg-rose-950/60 border-rose-500/60 text-rose-200 animate-pulse";

            return (
              <button
                key={m.machineId}
                onClick={() => setSelectedMachineId(m.machineId)}
                className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden ${bg} ${
                  isSelected ? "ring-2 ring-cyan-400 scale-[1.02] shadow-lg" : "hover:opacity-90"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-extrabold font-mono text-white">{m.machineId}</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/40">{m.riskLevel}</span>
                </div>
                <div className="text-xs font-semibold truncate text-slate-200">{m.machineName}</div>
                <div className="mt-2 flex items-center justify-between text-[11px] font-mono">
                  <span>Risk: <strong className="text-white">{m.failureRisk}%</strong></span>
                  <span>Health: <strong>{m.healthScore}%</strong></span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Machine Telemetry & Interactive Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Realtime Charts */}
        <div className="lg:col-span-8 space-y-6">
          {/* Temperature & Vibration Trend Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-bold text-white">Real-Time Temperature & Vibration Telemetry</h4>
                <p className="text-xs text-slate-400">Comparing MC-007 (Hydraulic Press) vs Baseline Units</p>
              </div>
              <span className="text-xs text-cyan-400 font-mono">Live Sensor Feed</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tempTrendData}>
                  <defs>
                    <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} domain={[60, 105]} />
                  <RechartsTooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px" }} />
                  <Area type="monotone" dataKey="MC007" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" name="MC-007 Temp (°C)" />
                  <Line type="monotone" dataKey="MC002" stroke="#f59e0b" strokeWidth={2} name="MC-002 Temp (°C)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Savings vs Maintenance Cost Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-bold text-white">Estimated Savings by Predictive Maintenance</h4>
                <p className="text-xs text-slate-400">Monthly Preventive Repair Cost vs Avoided Emergency Downtime ($)</p>
              </div>
              <span className="text-xs text-emerald-400 font-mono font-bold">Total Saved: $81,200</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={costVsSavingsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <RechartsTooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px" }} />
                  <Legend />
                  <Bar dataKey="Cost" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Maintenance Spend ($)" />
                  <Bar dataKey="Savings" fill="#10b981" radius={[6, 6, 0, 0]} name="Avoided Loss ($)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Selected Machine Card & Worker Shift Widget */}
        <div className="lg:col-span-4 space-y-6">
          {/* Selected Machine Detail Focus */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-cyan-400">{selectedMachine.machineId}</span>
              <span className="px-2 py-0.5 rounded text-xs font-bold bg-rose-950 text-rose-300 border border-rose-500/40">
                {selectedMachine.riskLevel} Risk
              </span>
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-white">{selectedMachine.machineName}</h3>
              <p className="text-xs text-slate-400">{selectedMachine.department} • {selectedMachine.plantLocation}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Temperature</span>
                <span className="text-rose-400 font-bold">{selectedMachine.temperature} °C</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Vibration</span>
                <span className="text-rose-400 font-bold">{selectedMachine.vibration} mm/s</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Failure Risk</span>
                <span className="text-rose-400 font-bold">{selectedMachine.failureRisk}%</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Health Score</span>
                <span className="text-amber-400 font-bold">{selectedMachine.healthScore} / 100</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
              <span className="text-slate-500 block text-[10px] uppercase">Predicted Component</span>
              <span className="text-white font-bold">{selectedMachine.predictedComponent}</span>
            </div>

            <button
              onClick={() => navigate("/run-analysis")}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" /> Run n8n AI Analysis on {selectedMachine.machineId}
            </button>
          </div>

          {/* Machine Operating Status Pie Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <h4 className="text-sm font-bold text-white mb-2">Plant Machine Health Distribution</h4>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusPieData} innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                    {statusPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px" }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Critical Alerts & Active Work Orders Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-400" /> Recent Critical Telemetry Alerts
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">High priority machine anomalies requiring autonomous 10-agent dispatch.</p>
          </div>
          <Link to="/machines" className="text-xs text-cyan-400 hover:underline flex items-center gap-1">
            View All Machines <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-3">Alert ID</th>
                <th className="py-3 px-3">Machine ID</th>
                <th className="py-3 px-3">Machine Name</th>
                <th className="py-3 px-3">Temp / Vib</th>
                <th className="py-3 px-3">Failure Risk</th>
                <th className="py-3 px-3">Predicted Component</th>
                <th className="py-3 px-3">Assigned Worker</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {machines.filter((m) => m.riskLevel !== "Low").map((m) => (
                <tr key={m.machineId} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-bold text-cyan-400">{m.activeAlert}</td>
                  <td className="py-3 px-3 font-bold text-white">{m.machineId}</td>
                  <td className="py-3 px-3 text-slate-300 font-sans">{m.machineName}</td>
                  <td className="py-3 px-3 text-rose-400">{m.temperature}°C / {m.vibration}mm/s</td>
                  <td className="py-3 px-3 font-bold text-rose-400">{m.failureRisk}%</td>
                  <td className="py-3 px-3 text-slate-300 font-sans">{m.predictedComponent}</td>
                  <td className="py-3 px-3 text-slate-300 font-sans">{m.assignedWorker}</td>
                  <td className="py-3 px-3 text-right font-sans">
                    <button
                      onClick={() => navigate("/run-analysis")}
                      className="px-3 py-1 rounded-lg bg-blue-600/20 text-cyan-300 hover:bg-blue-600 hover:text-white border border-blue-500/30 transition-all text-xs font-bold"
                    >
                      Run Workflow
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
