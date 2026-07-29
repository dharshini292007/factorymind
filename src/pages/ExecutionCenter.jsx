import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Cpu,
  Bot,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
  Eye,
  ChevronDown,
  ChevronUp,
  Send,
  FileCheck,
  RefreshCw,
  Loader2,
  Circle
} from "lucide-react";
import { useWorkflow } from "../context/WorkflowContext";
import { generateAgentPdf } from "../services/agentPdfService";
import { generateFinalReportPdf } from "../services/finalReportPdfService";
import { useNotification } from "../context/NotificationContext";

const AGENT_METADATA = [
  { num: 1, name: "Failure Prediction Agent", desc: "Analyses machine sensor telemetry to calculate probability of component failure." },
  { num: 2, name: "Maintenance Decision Agent", desc: "Evaluates severity threshold to decide between Repair, Replacement, or Monitoring." },
  { num: 3, name: "Root Cause Analysis Agent", desc: "Identifies primary mechanical/electrical root causes and sensor anomaly patterns." },
  { num: 4, name: "Technician Assignment Agent", desc: "Matches required repair skill set with available technicians in the 30-worker DB." },
  { num: 5, name: "Work Order Management Agent", desc: "Generates digital work order WO-2026-140 with safety and LOTO protocols." },
  { num: 6, name: "Spare Parts & Inventory Agent", desc: "Queries plant WMS for spare part stock, warehouse location, and lead times." },
  { num: 7, name: "Maintenance Scheduling Agent", desc: "Calculates optimal plant shutdown window to minimize production line downtime." },
  { num: 8, name: "Cost Estimation Agent", desc: "Computes spare parts, labour, downtime, and total repair ROI financial savings." },
  { num: 9, name: "Notification & Reporting Agent", desc: "Dispatches automated Telegram alerts to technician Marcus Vance and supervisors." },
  { num: 10, name: "Executive Decision Agent", desc: "Synthesizes 9 agent outputs into a final plant-level authorization and restart decision." }
];

export function ExecutionCenter() {
  const { agentStatuses, workflowResult, isAnalyzing, loadingStepMessage } = useWorkflow();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const [viewLayout, setViewLayout] = useState("vertical"); // 'vertical' | 'horizontal'
  const [expandedAgent, setExpandedAgent] = useState(null);

  const isWorkflowCompleted = Object.values(agentStatuses).every(s => s.status === "Completed");

  const handleDownloadIndividualPdf = (agentNum) => {
    if (!workflowResult) {
      addToast("Please run AI Analysis first to generate agent data.", "warning");
      return;
    }
    const agentKey = `agent${agentNum}`;
    const agentData = workflowResult[agentKey];
    if (!agentData) {
      addToast(`Agent ${agentNum} data not available yet.`, "warning");
      return;
    }
    generateAgentPdf(agentNum, agentData, workflowResult.machine);
    addToast(`PDF generated successfully for Agent ${agentNum}`, "success");
  };

  const handleDownloadConsolidatedPdf = () => {
    if (!workflowResult) {
      addToast("Please run AI Analysis first.", "warning");
      return;
    }
    generateFinalReportPdf(workflowResult);
    addToast("Complete Consolidated Maintenance Report PDF downloaded!", "success");
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Cpu className="w-3.5 h-3.5" /> Multi-Agent Workflow Orchestrator
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">AI Execution Center</h1>
          <p className="text-xs text-slate-400 mt-1">Real-time status tracking for Agents 1 through 10 connected to n8n Webhook.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg p-1">
            <button
              onClick={() => setViewLayout("vertical")}
              className={`px-3 py-1 text-xs rounded font-semibold transition-colors ${viewLayout === "vertical" ? "bg-blue-600 text-white" : "text-slate-400"}`}
            >
              Vertical Timeline
            </button>
            <button
              onClick={() => setViewLayout("horizontal")}
              className={`px-3 py-1 text-xs rounded font-semibold transition-colors ${viewLayout === "horizontal" ? "bg-blue-600 text-white" : "text-slate-400"}`}
            >
              Horizontal Flow
            </button>
          </div>

          <button
            onClick={handleDownloadConsolidatedPdf}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Download Complete PDF
          </button>
        </div>
      </div>

      {/* Completion Banner */}
      {isWorkflowCompleted && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            <div>
              <div className="font-extrabold text-sm text-white">✔ Complete 10-Agent Workflow Successfully Processed</div>
              <div className="text-xs text-emerald-300">
                Execution ID: {workflowResult?.executionId || "EXEC-104928"} • Machine: {workflowResult?.machine?.machineId || "MC-007"} • Work Order: WO-2026-140
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate("/final-report")}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors"
          >
            View Final Report
          </button>
        </div>
      )}

      {/* Agents Connected Timeline View */}
      {viewLayout === "vertical" ? (
        <div className="space-y-4 relative before:absolute before:left-8 before:top-6 before:bottom-6 before:w-0.5 before:bg-slate-800">
          {AGENT_METADATA.map((ag) => {
            const statusInfo = agentStatuses[ag.num] || { status: "Waiting", progress: 0, executionTime: "--" };
            const isCompleted = statusInfo.status === "Completed";
            const isProcessing = statusInfo.status === "Processing";
            const isFailed = statusInfo.status === "Failed";
            const isExpanded = expandedAgent === ag.num;

            const agentData = workflowResult ? workflowResult[`agent${ag.num}`] : null;

            return (
              <div key={ag.num} className="relative pl-16">
                {/* Node Icon */}
                <div
                  className={`absolute left-4 top-4 w-8 h-8 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold transition-all z-10 ${
                    isCompleted
                      ? "bg-emerald-950 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                      : isProcessing
                      ? "bg-blue-950 border-blue-500 text-blue-400 animate-pulse shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                      : isFailed
                      ? "bg-rose-950 border-rose-500 text-rose-400"
                      : "bg-slate-950 border-slate-800 text-slate-500"
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : ag.num}
                </div>

                {/* Card Container */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl hover:border-slate-700 transition-all">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-cyan-400">AGENT {ag.num}</span>
                      <h3 className="text-base font-extrabold text-white">{ag.name}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      {isCompleted && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                          ✔ Processing Completed
                        </span>
                      )}
                      {isProcessing && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-950 text-blue-400 border border-blue-500/30 flex items-center gap-1">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Processing...
                        </span>
                      )}
                      {!isCompleted && !isProcessing && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-950 text-slate-500 border border-slate-800">
                          Waiting for Execution
                        </span>
                      )}

                      <span className="text-xs text-slate-500 font-mono">({statusInfo.executionTime})</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 mb-3">{ag.desc}</p>

                  {/* Summary snippet if completed */}
                  {isCompleted && agentData && (
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 space-y-1 mb-3">
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Output Summary:</div>
                      <div className="text-emerald-400 font-semibold truncate">
                        {agentData.failurePrediction || agentData.maintenanceDecision || agentData.primaryRootCause || agentData.assignedWorker || agentData.workOrderId || agentData.availableParts || agentData.scheduledDate || agentData.finalEstimatedCost || agentData.telegramStatus || agentData.plantApprovalStatus || "Agent output ready."}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
                    <button
                      onClick={() => navigate(`/agents/${ag.num}`)}
                      className="px-3 py-1.5 rounded-lg bg-blue-600/20 text-cyan-300 hover:bg-blue-600 hover:text-white border border-blue-500/30 text-xs font-bold transition-all flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" /> View Agent {ag.num} Page
                    </button>

                    <button
                      onClick={() => handleDownloadIndividualPdf(ag.num)}
                      disabled={!isCompleted}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold transition-all flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Download Agent {ag.num} PDF
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Horizontal Workflow Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
          {AGENT_METADATA.map((ag) => {
            const statusInfo = agentStatuses[ag.num] || { status: "Waiting" };
            return (
              <div key={ag.num} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-400">Agent {ag.num}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-black/40 text-emerald-400">
                    {statusInfo.status}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white leading-snug">{ag.name}</h4>
                <button
                  onClick={() => navigate(`/agents/${ag.num}`)}
                  className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors"
                >
                  View Details
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
