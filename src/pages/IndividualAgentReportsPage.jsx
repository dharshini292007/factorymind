import React, { useEffect, useMemo, useState } from "react";
import { Download, FileText, PlayCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWorkflow } from "../context/WorkflowContext";
import { generateAgentPdf } from "../services/agentPdfService";
import { useNotification } from "../context/NotificationContext";

const AGENTS = [
  {
    num: 1,
    name: "Agent 1 - Failure Prediction",
    file: "FactoryMind-Agent-1-Failure-Prediction.pdf",
  },
  {
    num: 2,
    name: "Agent 2 - Maintenance Decision",
    file: "FactoryMind-Agent-2-Maintenance-Decision.pdf",
  },
  {
    num: 3,
    name: "Agent 3 - Root Cause Analysis",
    file: "FactoryMind-Agent-3-Root-Cause-Analysis.pdf",
  },
  {
    num: 4,
    name: "Agent 4 - Technician Assignment",
    file: "FactoryMind-Agent-4-Technician-Assignment.pdf",
  },
  {
    num: 5,
    name: "Agent 5 - Work Order Management",
    file: "FactoryMind-Agent-5-Work-Order.pdf",
  },
  {
    num: 6,
    name: "Agent 6 - Spare Parts and Inventory",
    file: "FactoryMind-Agent-6-Inventory.pdf",
  },
  {
    num: 7,
    name: "Agent 7 - Maintenance Scheduling",
    file: "FactoryMind-Agent-7-Scheduling.pdf",
  },
  {
    num: 8,
    name: "Agent 8 - Cost Estimation",
    file: "FactoryMind-Agent-8-Cost-Estimation.pdf",
  },
  {
    num: 9,
    name: "Agent 9 - Notification and Reporting",
    file: "FactoryMind-Agent-9-Notification.pdf",
  },
  {
    num: 10,
    name: "Agent 10 - Executive Decision",
    file: "FactoryMind-Agent-10-Executive-Decision.pdf",
  },
];

function readSavedWorkflowResult() {
  const possibleKeys = [
    "factoryMindLatestResult",
    "factoryMindResult",
    "workflowResult",
  ];

  for (const key of possibleKeys) {
    try {
      const value = localStorage.getItem(key);

      if (value) {
        const parsed = JSON.parse(value);

        if (parsed && typeof parsed === "object") {
          return parsed;
        }
      }
    } catch (error) {
      console.error(`Unable to read ${key} from LocalStorage`, error);
    }
  }

  return null;
}

function getAgentData(result, agentNumber) {
  if (!result) return null;

  const candidates = [
    result[`agent${agentNumber}`],
    result[`agent${agentNumber}Output`],
    result?.finalReport?.[`agent${agentNumber}`],
    result?.finalReport?.[`agent${agentNumber}Output`],
    result?.agents?.[`agent${agentNumber}`],
    result?.agents?.[agentNumber - 1],
    result?.data?.[`agent${agentNumber}`],
    result?.data?.[`agent${agentNumber}Output`],
  ];

  return (
    candidates.find((value) => {
      if (!value) return false;

      if (Array.isArray(value)) {
        return value.length > 0;
      }

      if (typeof value === "object") {
        return Object.keys(value).length > 0;
      }

      return String(value).trim().length > 0;
    }) || null
  );
}

function hasValidData(value) {
  if (!value) return false;

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (typeof value === "object") {
    return Object.keys(value).length > 0;
  }

  return String(value).trim().length > 0;
}

export function IndividualAgentReportsPage() {
  const navigate = useNavigate();
  const { workflowResult } = useWorkflow();
  const { addToast } = useNotification();

  const [savedResult, setSavedResult] = useState(() =>
    readSavedWorkflowResult()
  );

  useEffect(() => {
    if (workflowResult && typeof workflowResult === "object") {
      setSavedResult(workflowResult);

      try {
        localStorage.setItem(
          "factoryMindLatestResult",
          JSON.stringify(workflowResult)
        );
      } catch (error) {
        console.error("Unable to save workflow result", error);
      }
    }
  }, [workflowResult]);

  const latestResult = useMemo(
    () => workflowResult || savedResult,
    [workflowResult, savedResult]
  );

  const handleDownload = async (agentNumber) => {
    const agentData = getAgentData(latestResult, agentNumber);

    if (!latestResult) {
      addToast(
        "No workflow result found. Please run AI Analysis first.",
        "warning"
      );
      return;
    }

    if (!hasValidData(agentData)) {
      addToast(
        `Agent ${agentNumber} data is not available. Run the complete workflow first.`,
        "warning"
      );
      return;
    }

    try {
      const machineData =
        latestResult.machine ||
        latestResult.machineDetails ||
        latestResult.input ||
        {};

      await generateAgentPdf(
        agentNumber,
        agentData,
        machineData,
        latestResult
      );

      addToast(
        `Agent ${agentNumber} PDF downloaded successfully!`,
        "success"
      );
    } catch (error) {
      console.error(`Agent ${agentNumber} PDF error:`, error);

      addToast(
        `Unable to generate Agent ${agentNumber} PDF.`,
        "error"
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <FileText className="w-3.5 h-3.5" />
            Individual PDF Download Hub
          </div>

          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Individual Agent PDF Reports
          </h1>

          <p className="text-xs text-slate-400 mt-1">
            Download dedicated PDF documents for Agents 1 through 10.
          </p>
        </div>

        {!latestResult && (
          <button
            type="button"
            onClick={() => navigate("/run-analysis")}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all"
          >
            <PlayCircle className="w-4 h-4" />
            Run New Analysis
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AGENTS.map((agent) => {
          const agentData = getAgentData(latestResult, agent.num);
          const canDownload = hasValidData(agentData);

          return (
            <div
              key={agent.num}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-950 border border-blue-500/30 flex items-center justify-center font-mono font-bold text-cyan-400">
                  {agent.num}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">
                    {agent.name}
                  </h3>

                  <p className="text-[11px] text-slate-500 font-mono">
                    {agent.file}
                  </p>

                  <p
                    className={`mt-1 text-[11px] font-semibold ${
                      canDownload
                        ? "text-emerald-400"
                        : "text-amber-400"
                    }`}
                  >
                    {canDownload
                      ? "Data Available"
                      : "No Data Available"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleDownload(agent.num)}
                disabled={!canDownload}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-1.5 transition-all"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}