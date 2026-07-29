import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Bot,
  Download,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Send,
  ShieldCheck,
  User,
  Wrench,
  DollarSign,
  Calendar,
  Activity,
  Cpu
} from "lucide-react";
import { useWorkflow } from "../context/WorkflowContext";
import { generateAgentPdf } from "../services/agentPdfService";
import { useNotification } from "../context/NotificationContext";
import { TelegramPreview } from "../components/TelegramPreview";

const AGENT_TITLES = {
  1: { name: "Agent 1 – Failure Prediction", desc: "Predicts failure probability and component health from machine sensor readings." },
  2: { name: "Agent 2 – Maintenance Decision", desc: "Evaluates whether to Repair, Replace, or Monitor the affected component." },
  3: { name: "Agent 3 – Root Cause Analysis", desc: "Determines physical root causes, failure evidence, and sensor anomaly patterns." },
  4: { name: "Agent 4 – Technician Assignment", desc: "Matches technical repair skills with available technicians in the 30-worker database." },
  5: { name: "Agent 5 – Work Order Management", desc: "Generates digital work orders with safety, LOTO, and testing procedures." },
  6: { name: "Agent 6 – Spare Parts & Inventory", desc: "Verifies stock levels in WMS, warehouse locations, and procurement SLAs." },
  7: { name: "Agent 7 – Maintenance Scheduling", desc: "Schedules downtime window to minimize plant production line impact." },
  8: { name: "Agent 8 – Cost Estimation", desc: "Calculates total maintenance spend, downtime costs, and ROI savings." },
  9: { name: "Agent 9 – Notification & Reporting", desc: "Dispatches automated Telegram notifications to technician and shift lead." },
  10: { name: "Agent 10 – Executive Decision", desc: "Validates all 9 agents to issue final plant-level authorization and restart approval." }
};

export function AgentDetailPage() {
  const { id } = useParams();
  const agentNum = parseInt(id, 10) || 1;
  const { workflowResult } = useWorkflow();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const meta = AGENT_TITLES[agentNum] || { name: `Agent ${agentNum}`, desc: "Multi-agent autonomous module." };
  const agentKey = `agent${agentNum}`;
  const data = workflowResult ? workflowResult[agentKey] : null;
  const machine = workflowResult ? workflowResult.machine : {};

  const handleDownloadPdf = () => {
    if (!data) {
      addToast("Agent data not available. Please run AI Analysis first.", "warning");
      return;
    }
    generateAgentPdf(agentNum, data, machine);
    addToast(`Downloaded FactoryMind-Agent-${agentNum} PDF successfully!`, "success");
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Link to="/execution-center" className="text-xs text-cyan-400 hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Execution Center
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-xs font-mono font-bold text-slate-300">Agent {agentNum} of 10</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">{meta.name}</h1>
          <p className="text-xs text-slate-400 mt-1">{meta.desc}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadPdf}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4" /> Download Agent {agentNum} PDF
          </button>
        </div>
      </div>

      {/* Main Agent Details Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Status Badge */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-bold text-white">Execution Telemetry</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Processing Completed
            </span>
            <span className="text-slate-500">Duration: {data?.executionTime || "1.2s"}</span>
          </div>
        </div>

        {/* Machine Context Badge */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Target Machine</span>
            <span className="text-white font-bold">{machine.machineId || "MC-007"} - {machine.machineName || "Hydraulic Press"}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Alert ID</span>
            <span className="text-cyan-400 font-bold">{machine.alertId || "ALT-MC007-004"}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Failure Risk</span>
            <span className="text-rose-400 font-bold">{machine.failureRisk ?? 99}% ({machine.riskLevel || "Critical"})</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Work Order</span>
            <span className="text-amber-400 font-bold">WO-2026-140</span>
          </div>
        </div>

        {/* Dynamic Display per Agent */}
        {agentNum === 1 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Failure Probability & Component Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div><span className="text-slate-500">Predicted Failure:</span> <strong className="text-rose-400 block text-sm mt-0.5">{data?.failurePrediction}</strong></div>
                <div><span className="text-slate-500">Predicted Component:</span> <strong className="text-white block mt-0.5">{data?.predictedComponent}</strong></div>
                <div><span className="text-slate-500">Confidence Score:</span> <strong className="text-cyan-400 font-mono block mt-0.5">{data?.predictionConfidence}</strong></div>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div><span className="text-slate-500">Failure Summary:</span> <p className="text-slate-200 mt-1 leading-relaxed">{data?.failureSummary}</p></div>
                <div className="pt-2"><span className="text-slate-500">Recommended Action:</span> <p className="text-emerald-400 font-bold mt-1">{data?.recommendedAction}</p></div>
              </div>
            </div>
          </div>
        )}

        {agentNum === 2 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Maintenance Action Decision</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div><span className="text-slate-500">Decision:</span> <strong className="text-cyan-400 text-sm block mt-0.5">{data?.maintenanceDecision}</strong></div>
                <div><span className="text-slate-500">Priority Level:</span> <strong className="text-rose-400 block mt-0.5">{data?.priority}</strong></div>
                <div><span className="text-slate-500">Shutdown Requirement:</span> <strong className="text-amber-400 block mt-0.5">{data?.shutdownRequirement}</strong></div>
                <div><span className="text-slate-500">Expected Repair Time:</span> <strong className="text-white block mt-0.5">{data?.expectedRepairTime}</strong></div>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div><span className="text-slate-500">Decision Reason:</span> <p className="text-slate-200 mt-1">{data?.decisionReason}</p></div>
                <div className="pt-2"><span className="text-slate-500">Risk if Delayed:</span> <p className="text-rose-300 mt-1">{data?.riskIfDelayed}</p></div>
              </div>
            </div>
          </div>
        )}

        {agentNum === 3 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Root Cause Analysis & Sensor Evidence</h3>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-3">
              <div><span className="text-slate-500">Primary Root Cause:</span> <strong className="text-rose-400 text-sm block mt-0.5">{data?.primaryRootCause}</strong></div>
              <div><span className="text-slate-500">Failure Evidence:</span> <p className="text-slate-200 mt-1">{data?.failureEvidence}</p></div>
              <div><span className="text-slate-500">Affected Component:</span> <strong className="text-white">{data?.affectedComponent}</strong></div>
              <div><span className="text-slate-500 font-bold block mb-1">Inspection Steps:</span>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  {Array.isArray(data?.inspectionSteps) ? data.inspectionSteps.map((step, idx) => <li key={idx}>{step}</li>) : <li>{data?.inspectionSteps}</li>}
                </ul>
              </div>
            </div>
          </div>
        )}

        {agentNum === 4 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Matched Technician Profile (30-Worker Database)</h3>
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-2">
                <div><span className="text-slate-500">Assigned Technician:</span> <strong className="text-cyan-400 text-base block">{data?.assignedWorker} ({data?.workerId})</strong></div>
                <div><span className="text-slate-500">Phone Number:</span> <span className="text-white font-mono">{data?.phoneNumber}</span></div>
                <div><span className="text-slate-500">Email:</span> <span className="text-slate-300 font-mono">{data?.email}</span></div>
                <div><span className="text-slate-500">Primary Skill:</span> <span className="text-white font-bold">{data?.primarySkill}</span></div>
                <div><span className="text-slate-500">Shift & Working Time:</span> <span className="text-cyan-300 font-mono">{data?.assignedShift} ({data?.workingHours})</span></div>
              </div>
              <div className="space-y-2">
                <div><span className="text-slate-500">Match Score:</span> <strong className="text-emerald-400 font-mono text-sm block">{data?.matchScore}</strong></div>
                <div><span className="text-slate-500">Certification:</span> <span className="text-slate-200">{data?.certification}</span></div>
                <div><span className="text-slate-500">Assignment Rationale:</span> <p className="text-slate-300 mt-1">{data?.assignmentReason}</p></div>
              </div>
            </div>
          </div>
        )}

        {agentNum === 5 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Work Order Specifications</h3>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-3 font-mono">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <div><span className="text-slate-500 block">Work Order ID</span><strong className="text-cyan-400 text-sm">{data?.workOrderId}</strong></div>
                <div><span className="text-slate-500 block">Work Order Type</span><strong className="text-white">{data?.workOrderType}</strong></div>
                <div><span className="text-slate-500 block">Status</span><strong className="text-emerald-400">{data?.status}</strong></div>
              </div>
              <div className="pt-2"><span className="text-slate-500 font-bold block mb-1">Maintenance Instructions:</span>
                <ul className="list-disc list-inside space-y-1 text-slate-300 font-sans">
                  {Array.isArray(data?.instructions) ? data.instructions.map((inst, idx) => <li key={idx}>{inst}</li>) : <li>{data?.instructions}</li>}
                </ul>
              </div>
            </div>
          </div>
        )}

        {agentNum === 6 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Spare Parts Inventory Verification</h3>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-3">
              <div><span className="text-slate-500">Inventory Status:</span> <strong className="text-emerald-400 text-sm block mt-0.5">{data?.availableParts}</strong></div>
              <div><span className="text-slate-500">Warehouse Location:</span> <strong className="text-white font-mono">{data?.warehouseLocation}</strong></div>
              <div><span className="text-slate-500">Supplier SLA:</span> <span className="text-slate-300">{data?.supplierStatus}</span></div>
            </div>
          </div>
        )}

        {agentNum === 7 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Maintenance Schedule & Shutdown Window</h3>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-3 font-mono">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div><span className="text-slate-500 block">Scheduled Date</span><strong className="text-cyan-400 text-sm">{data?.scheduledDate}</strong></div>
                <div><span className="text-slate-500 block">Window Time</span><strong className="text-white">{data?.scheduledStartTime} - {data?.scheduledEndTime}</strong></div>
                <div><span className="text-slate-500 block">Downtime Estimate</span><strong className="text-amber-400">{data?.downtimeEstimate}</strong></div>
              </div>
            </div>
          </div>
        )}

        {agentNum === 8 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Financial Cost & ROI Analysis</h3>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-3 font-mono">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div><span className="text-slate-500 block">Spare Parts Cost</span><strong className="text-white">{data?.sparePartsCost}</strong></div>
                <div><span className="text-slate-500 block">Labour Cost</span><strong className="text-white">{data?.labourCost}</strong></div>
                <div><span className="text-slate-500 block">Final Estimated Cost</span><strong className="text-cyan-400 text-sm">{data?.finalEstimatedCost}</strong></div>
              </div>
              <div className="pt-2 border-t border-slate-800"><span className="text-slate-500 block">Estimated Savings:</span><strong className="text-emerald-400 text-base">{data?.costSavingEstimate}</strong></div>
            </div>
          </div>
        )}

        {agentNum === 9 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Telegram Dispatch & Notification Audit</h3>
            <TelegramPreview
              telegramMessage={data?.messagePreview}
              telegramStatus={data?.telegramStatus}
              sentTime={data?.sentTime}
              recipient={data?.assignedWorkerNotification}
            />
          </div>
        )}

        {agentNum === 10 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Executive Plant Sign-Off & Restart Authorization</h3>
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-xs space-y-4">
              <div><span className="text-slate-500 font-bold">Plant Approval Status:</span> <strong className="text-emerald-400 text-lg block font-mono mt-1">{data?.plantApprovalStatus}</strong></div>
              <div><span className="text-slate-500">Executive Decision:</span> <p className="text-white text-sm font-bold mt-1">{data?.finalExecutiveDecision}</p></div>
              <div><span className="text-slate-500">Management Summary:</span> <p className="text-slate-300 mt-1 leading-relaxed">{data?.managementSummary}</p></div>
            </div>
          </div>
        )}

        {/* Bottom Pagination Nav */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs font-bold">
          {agentNum > 1 ? (
            <button
              onClick={() => navigate(`/agents/${agentNum - 1}`)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Agent {agentNum - 1}
            </button>
          ) : <div />}

          {agentNum < 10 ? (
            <button
              onClick={() => navigate(`/agents/${agentNum + 1}`)}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500 flex items-center gap-1.5"
            >
              Agent {agentNum + 1} <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => navigate("/final-report")}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 flex items-center gap-1.5"
            >
              View Consolidated Report <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
