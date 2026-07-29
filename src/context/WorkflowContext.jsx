import React, { createContext, useContext, useState, useEffect } from "react";
import { INITIAL_MACHINES } from "../data/machinesData";
import { INITIAL_WORKERS } from "../data/workersData";
import { runPredictiveMaintenanceWorkflow } from "../services/factoryMindApi";
import { saveReportToHistory, getReportHistory } from "../services/reportHistoryService";

const WorkflowContext = createContext();

const INITIAL_AGENT_STATUSES = {
  1: { status: "Waiting", progress: 0, executionTime: "--" },
  2: { status: "Waiting", progress: 0, executionTime: "--" },
  3: { status: "Waiting", progress: 0, executionTime: "--" },
  4: { status: "Waiting", progress: 0, executionTime: "--" },
  5: { status: "Waiting", progress: 0, executionTime: "--" },
  6: { status: "Waiting", progress: 0, executionTime: "--" },
  7: { status: "Waiting", progress: 0, executionTime: "--" },
  8: { status: "Waiting", progress: 0, executionTime: "--" },
  9: { status: "Waiting", progress: 0, executionTime: "--" },
  10: { status: "Waiting", progress: 0, executionTime: "--" }
};

export function WorkflowProvider({ children }) {
  const [machines, setMachines] = useState(INITIAL_MACHINES);
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [agentStatuses, setAgentStatuses] = useState(INITIAL_AGENT_STATUSES);
  const [workflowResult, setWorkflowResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [executionProgress, setExecutionProgress] = useState(0);
  const [loadingStepMessage, setLoadingStepMessage] = useState("");
  const [reportHistory, setReportHistoryState] = useState(() => getReportHistory());

  const resetAgentStatuses = () => {
    setAgentStatuses(INITIAL_AGENT_STATUSES);
    setExecutionProgress(0);
  };

  const executeLiveAnalysis = async (sensorPayload, notifyCallback) => {
    setIsAnalyzing(true);
    resetAgentStatuses();
    setLoadingStepMessage("Connecting to FactoryMind AI workflow...");
    setExecutionProgress(5);

    // Simulate step-by-step UI visual feedback while waiting for n8n API response
    const agentMessages = [
      "Agent 1 is analysing failure probability...",
      "Agent 2 is selecting maintenance action...",
      "Agent 3 is identifying root cause...",
      "Agent 4 is selecting a qualified worker...",
      "Agent 5 is creating the work order...",
      "Agent 6 is checking spare-parts inventory...",
      "Agent 7 is preparing the maintenance schedule...",
      "Agent 8 is estimating total maintenance cost...",
      "Agent 9 is preparing Telegram notification...",
      "Agent 10 is evaluating executive plant approval..."
    ];

    let currentStep = 1;
    const interval = setInterval(() => {
      if (currentStep <= 10) {
        setAgentStatuses(prev => ({
          ...prev,
          [currentStep]: { status: "Processing", progress: 65, executionTime: "In progress..." }
        }));
        setLoadingStepMessage(agentMessages[currentStep - 1]);
        setExecutionProgress(Math.min(currentStep * 9, 90));
        currentStep++;
      }
    }, 450);

    const apiResponse = await runPredictiveMaintenanceWorkflow(sensorPayload);
    clearInterval(interval);

    if (apiResponse.success && apiResponse.data) {
      const norm = apiResponse.data;
      setWorkflowResult(norm);

      // Complete all agents status to green tick
      const completedStatuses = {};
      for (let i = 1; i <= 10; i++) {
        completedStatuses[i] = {
          status: "Completed",
          progress: 100,
          executionTime: norm[`agent${i}`]?.executionTime || "1.2s"
        };
      }
      setAgentStatuses(completedStatuses);
      setExecutionProgress(100);
      setLoadingStepMessage("Complete 10-Agent Workflow Successfully Processed");

      // Save report to local storage
      if (norm.finalReport) {
        const saved = saveReportToHistory(norm.finalReport);
        setReportHistoryState(saved);
      }

      if (notifyCallback) notifyCallback("Complete 10-Agent Workflow Processed Successfully", "success");
      setIsAnalyzing(false);
      return { success: true, data: norm };
    } else {
      // If error occurs, use fallback normalized data so app displays safely
      const fallbackNorm = apiResponse.fallbackData;
      setWorkflowResult(fallbackNorm);

      const errorStatuses = {};
      for (let i = 1; i <= 10; i++) {
        errorStatuses[i] = {
          status: i === 1 ? "Failed" : "Completed",
          progress: 100,
          executionTime: "Fallback"
        };
      }
      setAgentStatuses(errorStatuses);
      setExecutionProgress(100);
      setLoadingStepMessage(`Workflow Completed with Warning: ${apiResponse.error}`);

      if (notifyCallback) notifyCallback(`Workflow notice: ${apiResponse.error}`, "warning");
      setIsAnalyzing(false);
      return { success: false, error: apiResponse.error, data: fallbackNorm };
    }
  };

  const refreshHistory = () => {
    setReportHistoryState(getReportHistory());
  };

  return (
    <WorkflowContext.Provider
      value={{
        machines,
        setMachines,
        workers,
        setWorkers,
        agentStatuses,
        workflowResult,
        setWorkflowResult,
        isAnalyzing,
        executionProgress,
        loadingStepMessage,
        executeLiveAnalysis,
        resetAgentStatuses,
        reportHistory,
        refreshHistory
      }}
    >
      {children}
    </WorkflowContext.Provider>
  );
}

export function useWorkflow() {
  return useContext(WorkflowContext);
}
