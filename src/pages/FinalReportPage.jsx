import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FileCheck,
  Download,
  Printer,
  Share2,
  Send,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  User,
  Wrench,
  DollarSign,
  Calendar,
  ShieldCheck,
  Bot
} from "lucide-react";
import { useWorkflow } from "../context/WorkflowContext";
import { generateFinalReportPdf } from "../services/finalReportPdfService";
import { useNotification } from "../context/NotificationContext";

export function FinalReportPage() {
  const { workflowResult } = useWorkflow();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const handleDownloadPdf = () => {
    if (!workflowResult) {
      addToast("Please run AI Analysis first.", "warning");
      return;
    }
    generateFinalReportPdf(workflowResult);
    addToast("Downloaded Complete Consolidated Maintenance Report PDF successfully!", "success");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast("Report URL copied to clipboard!", "info");
    }
  };

  if (!workflowResult) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-4 max-w-xl mx-auto my-12">
        <Cpu className="w-16 h-16 text-slate-600 mx-auto animate-pulse" />
        <h2 className="text-xl font-bold text-white">No Active Consolidated Report</h2>
        <p className="text-xs text-slate-400">
          Run the complete 10-Agent AI Analysis on any machine to generate a live executive report.
        </p>
        <button
          onClick={() => navigate("/run-analysis")}
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-500 transition-all"
        >
          Run AI Analysis Now
        </button>
      </div>
    );
  }

  const { machine, agent1, agent2, agent3, agent4, agent5, agent6, agent7, agent8, agent9, agent10, finalReport } = workflowResult;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Top Header Actions Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <FileCheck className="w-3.5 h-3.5" /> Consolidated Executive Report
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">FactoryMind AI – Predictive Maintenance Report</h1>
          <p className="text-xs text-slate-400 mt-1">
            Report ID: <span className="text-cyan-400 font-mono font-bold">{finalReport?.reportId}</span> • Generated: {new Date().toLocaleString()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleDownloadPdf}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Download Complete PDF
          </button>
          <button
            onClick={handlePrint}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
          <button
            onClick={handleShare}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4" /> Share
          </button>
        </div>
      </div>

      {/* Main Report Document Sheet */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-8 font-sans">
        {/* Section 1: Executive Summary */}
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" /> 1. Executive Summary & Plant Decision
          </h2>
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Plant Approval Status:</span>
              <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 font-extrabold font-mono">
                {agent10?.plantApprovalStatus || "APPROVED FOR EXECUTION"}
              </span>
            </div>
            <p className="text-slate-200 leading-relaxed pt-2">{agent10?.managementSummary}</p>
          </div>
        </section>

        {/* Section 2: Machine Details & Sensor Data */}
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-white border-b border-slate-800 pb-2">
            2. Machine Details & Telemetry
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Machine ID</span>
              <span className="text-cyan-400 font-bold">{machine?.machineId}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Machine Name</span>
              <span className="text-white font-bold">{machine?.machineName}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Temperature / Vibration</span>
              <span className="text-rose-400 font-bold">{machine?.temperature}°C / {machine?.vibration}mm/s</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Failure Risk</span>
              <span className="text-rose-400 font-bold">{machine?.failureRisk}% ({machine?.riskLevel})</span>
            </div>
          </div>
        </section>

        {/* Section 3: 10-Agent Findings Summary */}
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-white border-b border-slate-800 pb-2">
            3. Autonomous 10-Agent Workflow Summary
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase">
                  <th className="py-2.5 px-3">Agent</th>
                  <th className="py-2.5 px-3">Module Name</th>
                  <th className="py-2.5 px-3">Key Output & Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 1</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Failure Prediction</td>
                  <td className="py-2.5 px-3 text-rose-400">{agent1?.failurePrediction}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 2</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Maintenance Decision</td>
                  <td className="py-2.5 px-3 text-white">{agent2?.maintenanceDecision} ({agent2?.priority})</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 3</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Root Cause Analysis</td>
                  <td className="py-2.5 px-3 text-slate-200">{agent3?.primaryRootCause}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 4</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Technician Assignment</td>
                  <td className="py-2.5 px-3 text-emerald-400 font-bold">{agent4?.assignedWorker} ({agent4?.workerId}) - {agent4?.primarySkill}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 5</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Work Order Mgmt</td>
                  <td className="py-2.5 px-3 text-amber-400">{agent5?.workOrderId} ({agent5?.status})</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 6</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Spare Parts & Inventory</td>
                  <td className="py-2.5 px-3 text-white">{agent6?.availableParts} ({agent6?.warehouseLocation})</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 7</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Scheduling</td>
                  <td className="py-2.5 px-3 text-cyan-300">{agent7?.scheduledDate} {agent7?.scheduledStartTime} ({agent7?.downtimeEstimate})</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 8</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Cost Estimation</td>
                  <td className="py-2.5 px-3 text-emerald-400 font-bold">Estimated Cost: {agent8?.finalEstimatedCost} | Savings: {agent8?.costSavingEstimate}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 9</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Telegram & Reporting</td>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Telegram Status: {agent9?.telegramStatus}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-cyan-400 font-bold">Agent 10</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans font-bold">Executive Decision</td>
                  <td className="py-2.5 px-3 text-emerald-400 font-bold">{agent10?.plantApprovalStatus}: {agent10?.finalExecutiveDecision}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Assigned Worker Details */}
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-white border-b border-slate-800 pb-2">
            4. Assigned Technician Profile (Agent 4 Match)
          </h2>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div><span className="text-slate-500 block">Worker ID</span><strong className="text-cyan-400">{agent4?.workerId}</strong></div>
            <div><span className="text-slate-500 block">Full Name</span><strong className="text-white">{agent4?.assignedWorker}</strong></div>
            <div><span className="text-slate-500 block">Phone</span><span className="text-slate-200">{agent4?.phoneNumber}</span></div>
            <div><span className="text-slate-500 block">Shift</span><span className="text-slate-200">{agent4?.assignedShift} ({agent4?.workingHours})</span></div>
            <div><span className="text-slate-500 block">Primary Skill</span><span className="text-emerald-400 font-bold">{agent4?.primarySkill}</span></div>
            <div><span className="text-slate-500 block">Match Score</span><span className="text-emerald-400 font-bold">{agent4?.matchScore}</span></div>
          </div>
        </section>
      </div>
    </div>
  );
}
