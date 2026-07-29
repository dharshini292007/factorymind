import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { History, Search, Download, Trash2, Eye, FileCheck, Calendar, Filter } from "lucide-react";
import { useWorkflow } from "../context/WorkflowContext";
import { deleteReportFromHistory, clearReportHistory } from "../services/reportHistoryService";
import { generateFinalReportPdf } from "../services/finalReportPdfService";
import { useNotification } from "../context/NotificationContext";

export function ReportHistoryPage() {
  const { reportHistory, refreshHistory, workflowResult } = useWorkflow();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");

  const handleDelete = (executionId) => {
    deleteReportFromHistory(executionId);
    refreshHistory();
    addToast("Report deleted from local history.", "info");
  };

  const handleClearAll = () => {
    if (window.confirm("Clear all saved reports from LocalStorage?")) {
      clearReportHistory();
      refreshHistory();
      addToast("Report history cleared.", "info");
    }
  };

  const filteredReports = reportHistory.filter((r) => {
    const matchesSearch =
      (r.reportId || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.machineId || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.machineName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.assignedWorker || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = riskFilter === "All" || r.riskLevel === riskFilter;
    return matchesSearch && matchesRisk;
  });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <History className="w-3.5 h-3.5" /> Persistent LocalStorage History
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Report & Execution Audit History</h1>
          <p className="text-xs text-slate-400 mt-1">Archived 10-Agent Predictive Maintenance Runs & PDF Reports.</p>
        </div>

        {reportHistory.length > 0 && (
          <button
            onClick={handleClearAll}
            className="px-4 py-2 rounded-xl bg-rose-950/60 border border-rose-500/30 text-rose-300 hover:bg-rose-900 text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" /> Clear All History
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search report ID, machine ID, worker, or alert..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Risk Filter:</span>
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 focus:outline-none text-xs"
          >
            <option value="All">All Risks</option>
            <option value="Low">Low Risk</option>
            <option value="Warning">Warning</option>
            <option value="Critical">Critical</option>
          </select>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-x-auto">
        {filteredReports.length === 0 ? (
          <div className="text-center py-12 text-slate-500 space-y-2">
            <History className="w-12 h-12 text-slate-600 mx-auto" />
            <p className="text-sm font-bold text-slate-400">No Historical Reports Found</p>
            <p className="text-xs">Executed workflow runs automatically save to LocalStorage here.</p>
          </div>
        ) : (
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase">
                <th className="py-3 px-3">Report ID</th>
                <th className="py-3 px-3">Execution ID</th>
                <th className="py-3 px-3">Machine</th>
                <th className="py-3 px-3">Risk Level</th>
                <th className="py-3 px-3">Assigned Tech</th>
                <th className="py-3 px-3">Cost / Savings</th>
                <th className="py-3 px-3">Decision</th>
                <th className="py-3 px-3">Generated Date</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {filteredReports.map((r) => (
                <tr key={r.executionId || r.reportId} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-bold text-cyan-400">{r.reportId}</td>
                  <td className="py-3 px-3 text-slate-300">{r.executionId}</td>
                  <td className="py-3 px-3 font-bold text-white font-sans">{r.machineId} ({r.machineName})</td>
                  <td className="py-3 px-3 font-bold text-rose-400 font-sans">{r.riskLevel}</td>
                  <td className="py-3 px-3 text-slate-200 font-sans">{r.assignedWorker}</td>
                  <td className="py-3 px-3 text-emerald-400">{r.estimatedCost} / {r.estimatedSavings}</td>
                  <td className="py-3 px-3 text-emerald-300 font-sans">{r.plantApprovalStatus}</td>
                  <td className="py-3 px-3 text-slate-400">{new Date(r.generatedAt).toLocaleString()}</td>
                  <td className="py-3 px-3 text-right font-sans space-x-2">
                    <button
                      onClick={() => navigate("/final-report")}
                      className="px-2.5 py-1 rounded bg-blue-600 text-white text-xs font-bold hover:bg-blue-500"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(r.executionId)}
                      className="px-2.5 py-1 rounded bg-rose-950 text-rose-300 hover:bg-rose-900 text-xs font-bold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
