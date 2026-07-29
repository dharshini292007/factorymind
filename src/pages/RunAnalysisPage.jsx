import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Play, RotateCcw, CheckCircle2, AlertTriangle, Cpu, Radio, Activity, RefreshCw, Zap } from "lucide-react";
import { useWorkflow } from "../context/WorkflowContext";
import { useNotification } from "../context/NotificationContext";
import { SAMPLE_INPUT_DATA } from "../data/sampleInputData";

export function RunAnalysisPage() {
  const { machines, executeLiveAnalysis, isAnalyzing, loadingStepMessage, executionProgress } = useWorkflow();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(SAMPLE_INPUT_DATA);
  const [validationError, setValidationError] = useState("");

  const handleSelectMachine = (e) => {
    const selectedId = e.target.value;
    const target = machines.find((m) => m.machineId === selectedId);
    if (target) {
      setFormData({
        machineId: target.machineId,
        machineName: target.machineName,
        temperature: target.temperature,
        vibration: target.vibration,
        current: target.current,
        voltage: target.voltage,
        rpm: target.rpm,
        failureRisk: target.failureRisk,
        healthScore: target.healthScore,
        predictedComponent: target.predictedComponent,
        riskLevel: target.riskLevel,
        alertId: target.activeAlert !== "None" ? target.activeAlert : `ALT-${target.machineId}-001`,
        timestamp: new Date().toISOString()
      });
    }
  };

  const handleLoadDemoData = () => {
    setFormData({
      ...SAMPLE_INPUT_DATA,
      timestamp: new Date().toISOString()
    });
    setValidationError("");
    addToast("Loaded Demo Sensor Data for Hydraulic Press (MC-007)", "info");
  };

  const handleReset = () => {
    setFormData({
      machineId: "",
      machineName: "",
      temperature: 0,
      vibration: 0,
      current: 0,
      voltage: 0,
      rpm: 0,
      failureRisk: 0,
      healthScore: 0,
      predictedComponent: "",
      riskLevel: "Low",
      alertId: "",
      timestamp: new Date().toISOString()
    });
    setValidationError("");
  };

  const validateForm = () => {
    if (!formData.machineId || !formData.machineName) {
      setValidationError("Please select or enter a valid Machine ID and Machine Name.");
      return false;
    }
    if (formData.temperature < 0 || formData.vibration < 0) {
      setValidationError("Sensor readings must be non-negative numeric values.");
      return false;
    }
    if (formData.failureRisk < 0 || formData.failureRisk > 100) {
      setValidationError("Failure Risk percentage must be between 0% and 100%.");
      return false;
    }
    setValidationError("");
    return true;
  };

  const handleRunWorkflow = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    addToast("Initiating HTTP POST Request to n8n Webhook...", "info");
    const result = await executeLiveAnalysis(formData, (msg, type) => addToast(msg, type));

    if (result.success) {
      navigate("/execution-center");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" /> n8n 10-Agent Production Endpoint
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Run Complete 10-Agent AI Analysis</h1>
          <p className="text-xs text-slate-400 mt-1">
            Transmits real-time machine telemetry to the n8n backend for autonomous multi-agent reasoning.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleLoadDemoData}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors"
          >
            Load Demo Data (MC-007)
          </button>
        </div>
      </div>

      {/* Main Analysis Form Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Machine Quick Dropdown Selector */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
          <div>
            <span className="text-xs font-bold text-white block">Quick Select Monitored Machine</span>
            <span className="text-[11px] text-slate-400">Pre-fill form telemetry from Machine Database records.</span>
          </div>

          <select
            onChange={handleSelectMachine}
            value={formData.machineId}
            className="bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2 text-xs font-mono font-bold focus:outline-none focus:border-cyan-500"
          >
            <option value="">Select a Machine...</option>
            {machines.map((m) => (
              <option key={m.machineId} value={m.machineId}>
                {m.machineId} - {m.machineName} ({m.riskLevel} Risk)
              </option>
            ))}
          </select>
        </div>

        {validationError && (
          <div className="p-4 rounded-2xl bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-3">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Input Fields Grid */}
        <form onSubmit={handleRunWorkflow} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Machine ID</label>
              <input
                type="text"
                value={formData.machineId}
                onChange={(e) => setFormData({ ...formData, machineId: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Machine Name</label>
              <input
                type="text"
                value={formData.machineName}
                onChange={(e) => setFormData({ ...formData, machineName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Temperature (°C)</label>
              <input
                type="number"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-rose-400 font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Vibration (mm/s)</label>
              <input
                type="number"
                step="0.1"
                value={formData.vibration}
                onChange={(e) => setFormData({ ...formData, vibration: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-rose-400 font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Current (Amperes)</label>
              <input
                type="number"
                step="0.1"
                value={formData.current}
                onChange={(e) => setFormData({ ...formData, current: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Voltage (Volts)</label>
              <input
                type="number"
                value={formData.voltage}
                onChange={(e) => setFormData({ ...formData, voltage: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">RPM (Rotations/min)</label>
              <input
                type="number"
                value={formData.rpm}
                onChange={(e) => setFormData({ ...formData, rpm: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Failure Risk (%)</label>
              <input
                type="number"
                value={formData.failureRisk}
                onChange={(e) => setFormData({ ...formData, failureRisk: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-rose-400 font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Health Score (0-100)</label>
              <input
                type="number"
                value={formData.healthScore}
                onChange={(e) => setFormData({ ...formData, healthScore: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-400 font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Predicted Component</label>
              <input
                type="text"
                value={formData.predictedComponent}
                onChange={(e) => setFormData({ ...formData, predictedComponent: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Risk Level</label>
              <select
                value={formData.riskLevel}
                onChange={(e) => setFormData({ ...formData, riskLevel: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-bold"
              >
                <option value="Low">Low</option>
                <option value="Warning">Warning</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Alert ID</label>
              <input
                type="text"
                value={formData.alertId}
                onChange={(e) => setFormData({ ...formData, alertId: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-cyan-400 font-mono font-bold"
                required
              />
            </div>
          </div>

          {/* Progress Overlay / Indicator */}
          {isAnalyzing && (
            <div className="p-6 rounded-2xl bg-blue-950/60 border border-blue-500/40 text-xs space-y-3">
              <div className="flex items-center justify-between text-blue-300 font-bold">
                <span className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
                  {loadingStepMessage}
                </span>
                <span className="font-mono text-white">{executionProgress}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full transition-all duration-300"
                  style={{ width: `${executionProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Form
            </button>

            <button
              type="submit"
              disabled={isAnalyzing}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-extrabold text-sm shadow-xl shadow-blue-500/20 flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isAnalyzing ? "Executing 10-Agent Workflow..." : "Run Complete 10-Agent Analysis"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
