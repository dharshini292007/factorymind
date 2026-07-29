import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Bell, Shield, Radio, Play, RefreshCw, User, Cpu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useWorkflow } from "../context/WorkflowContext";

export function Navbar({ sidebarCollapsed }) {
  const { user } = useAuth();
  const { isAnalyzing } = useWorkflow();
  const location = useLocation();
  const [timeStr, setTimeStr] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString("en-US", { hour12: false }));
      setDateStr(now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === "/dashboard" || path === "/") return "Command Center Dashboard";
    if (path === "/live-monitoring") return "Live Machine Telemetry";
    if (path === "/machines") return "Machine Database";
    if (path === "/workers") return "Worker & Technician Directory";
    if (path === "/run-analysis") return "Run AI Predictive Analysis";
    if (path === "/execution-center") return "Multi-Agent Execution Center";
    if (path.startsWith("/agents/")) {
      const agentId = path.split("/")[2];
      return `AI Workflow / Agent ${agentId}`;
    }
    if (path === "/final-report") return "Final Consolidated Report";
    if (path === "/individual-reports") return "Individual Agent PDF Hub";
    if (path === "/telegram-preview") return "Telegram Notification Status";
    if (path === "/report-history") return "Report & Execution History";
    if (path === "/maintenance-history") return "Plant Maintenance Audit Logs";
    if (path === "/settings") return "System Settings & API Gateway";
    if (path === "/help") return "Documentation & Platform Manual";
    return "Operations Hub";
  };

  return (
    <header
      className={`fixed top-0 right-0 z-30 h-16 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md flex items-center justify-between px-6 transition-all duration-300 ${
        sidebarCollapsed ? "left-16" : "left-64"
      }`}
    >
      {/* Breadcrumb & Path */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="text-slate-500 font-mono">FactoryMind</span>
          <span>/</span>
          <span className="text-cyan-400 font-semibold">{getBreadcrumbs()}</span>
        </div>
      </div>

      {/* Right Navbar Controls */}
      <div className="flex items-center gap-4">
        {/* Connectivity Status Indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-mono">
          <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="text-slate-300">n8n Webhook:</span>
          <span className="text-emerald-400 font-semibold">Online</span>
        </div>

        {/* Live Date Time */}
        <div className="hidden md:flex flex-col text-right font-mono text-[11px] leading-tight text-slate-300">
          <span className="font-bold text-white">{timeStr}</span>
          <span className="text-slate-400">{dateStr}</span>
        </div>

        {/* Quick Analysis Trigger Button */}
        <Link
          to="/run-analysis"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-500/20 transition-all hover:scale-105"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span className="hidden lg:inline">Run AI Analysis</span>
        </Link>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-4 text-xs z-50">
              <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                <span className="font-bold text-white">System Alerts & Logs</span>
                <span className="text-[10px] text-cyan-400 font-mono">Live Sync</span>
              </div>
              <div className="space-y-2.5">
                <div className="p-2 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-200">
                  <div className="font-bold">MC-007 Hydraulic Press</div>
                  <div className="text-[11px] text-rose-300">Critical Failure Risk: 99% (Temp: 98°C)</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-800 text-slate-300">
                  <div className="font-bold text-white">Technician Assignment</div>
                  <div className="text-[11px] text-slate-400">Marcus Vance (WRK-001) matched for WO-2026-140.</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold text-xs shadow-md">
            {user?.name ? user.name.charAt(0) : "A"}
          </div>
          <div className="hidden xl:flex flex-col text-left text-xs">
            <span className="font-bold text-white leading-none">{user?.name || "Administrator"}</span>
            <span className="text-[10px] text-slate-400 mt-0.5">{user?.role || "Chief Engineer"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
