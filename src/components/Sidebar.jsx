import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Activity,
  HardDrive,
  Users,
  PlayCircle,
  Cpu,
  Bot,
  FileCheck,
  FileText,
  Send,
  History,
  Clock,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Check,
  AlertTriangle,
  Loader2,
  Circle
} from "lucide-react";
import { useWorkflow } from "../context/WorkflowContext";
import { useAuth } from "../context/AuthContext";

export function Sidebar({ collapsed, setCollapsed }) {
  const { agentStatuses } = useWorkflow();
  const { logout } = useAuth();
  const location = useLocation();

  const getAgentBadge = (agentNum) => {
    const info = agentStatuses[agentNum] || { status: "Waiting" };
    if (info.status === "Completed") {
      return (
        <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-1.5 py-0.5 rounded">
          <Check className="w-3 h-3 text-emerald-400" />
          {!collapsed && "Completed"}
        </span>
      );
    }
    if (info.status === "Processing") {
      return (
        <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold text-blue-400 bg-blue-950/80 border border-blue-500/30 px-1.5 py-0.5 rounded">
          <Loader2 className="w-3 h-3 text-blue-400 animate-spin" />
          {!collapsed && "Running"}
        </span>
      );
    }
    if (info.status === "Failed") {
      return (
        <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold text-rose-400 bg-rose-950/80 border border-rose-500/30 px-1.5 py-0.5 rounded">
          <AlertTriangle className="w-3 h-3 text-rose-400" />
          {!collapsed && "Failed"}
        </span>
      );
    }
    return (
      <span className="ml-auto inline-flex items-center gap-1 text-[10px] text-slate-500">
        <Circle className="w-2 h-2 fill-slate-600 text-slate-600" />
      </span>
    );
  };

  const navSection = (title, items) => (
    <div className="mb-5">
      {!collapsed && (
        <h3 className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
          {title}
        </h3>
      )}
      <ul className="space-y-0.5">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-blue-600/20 text-cyan-300 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`
                }
                title={collapsed ? item.label : undefined}
              >
                <item.icon className={`w-4 h-4 shrink-0 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {item.agentNum && getAgentBadge(item.agentNum)}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-40 bg-slate-900 border-r border-slate-800 flex flex-col transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Sidebar Header */}
      <div className="h-16 border-b border-slate-800 flex items-center justify-between px-3">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-white tracking-tight leading-none">
                FACTORYMIND <span className="text-cyan-400">AI</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">v2.4 Enterprise</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-2 py-4 scrollbar-thin scrollbar-thumb-slate-800">
        {navSection("Overview", [
          { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
          { label: "Live Machine Monitoring", path: "/live-monitoring", icon: Activity },
          { label: "Machine Database", path: "/machines", icon: HardDrive },
          { label: "Worker Database", path: "/workers", icon: Users },
          { label: "Run AI Analysis", path: "/run-analysis", icon: PlayCircle }
        ])}

        {navSection("AI Workflow", [
          { label: "Execution Center", path: "/execution-center", icon: Cpu },
          { label: "Agent 1 - Failure Prediction", path: "/agents/1", icon: Bot, agentNum: 1 },
          { label: "Agent 2 - Maintenance Decision", path: "/agents/2", icon: Bot, agentNum: 2 },
          { label: "Agent 3 - Root Cause Analysis", path: "/agents/3", icon: Bot, agentNum: 3 },
          { label: "Agent 4 - Technician Assignment", path: "/agents/4", icon: Bot, agentNum: 4 },
          { label: "Agent 5 - Work Order Mgmt", path: "/agents/5", icon: Bot, agentNum: 5 },
          { label: "Agent 6 - Spare Parts & Inventory", path: "/agents/6", icon: Bot, agentNum: 6 },
          { label: "Agent 7 - Scheduling", path: "/agents/7", icon: Bot, agentNum: 7 },
          { label: "Agent 8 - Cost Estimation", path: "/agents/8", icon: Bot, agentNum: 8 },
          { label: "Agent 9 - Notification & Report", path: "/agents/9", icon: Bot, agentNum: 9 },
          { label: "Agent 10 - Executive Decision", path: "/agents/10", icon: Bot, agentNum: 10 }
        ])}

        {navSection("Reports", [
          { label: "Final Consolidated Report", path: "/final-report", icon: FileCheck },
          { label: "Individual Agent Reports", path: "/individual-reports", icon: FileText },
          { label: "Telegram Preview", path: "/telegram-preview", icon: Send },
          { label: "Report History", path: "/report-history", icon: History },
          { label: "Maintenance History", path: "/maintenance-history", icon: Clock }
        ])}

        {navSection("System", [
          { label: "Settings", path: "/settings", icon: Settings },
          { label: "Help & Documentation", path: "/help", icon: HelpCircle }
        ])}
      </div>

      {/* Logout Button Footer */}
      <div className="p-2 border-t border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors"
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="w-4 h-4 shrink-0 text-rose-400" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
