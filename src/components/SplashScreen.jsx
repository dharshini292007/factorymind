import React, { useState, useEffect } from "react";
import { Cpu, ShieldCheck, Zap, Activity, Radio, ArrowRight } from "lucide-react";

export function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [initMessage, setInitMessage] = useState("Initializing FactoryMind AI Engine...");

  useEffect(() => {
    const messages = [
      "Initializing FactoryMind AI Engine...",
      "Connecting to Neural Industrial Mesh...",
      "Calibrating Telemetry Sensors...",
      "Establishing n8n 10-Agent Gateway...",
      "Readying Predictive Maintenance Workspace..."
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 4;
        const msgIndex = Math.min(Math.floor((next / 100) * messages.length), messages.length - 1);
        setInitMessage(messages[msgIndex]);
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        return next;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Background Graphic Lines & Nodes */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]" />
      
      {/* Floating Animated Radar Rings */}
      <div className="relative flex items-center justify-center mb-8">
        <div className="absolute w-64 h-64 border border-blue-500/20 rounded-full animate-ping" />
        <div className="absolute w-48 h-48 border border-cyan-500/30 rounded-full animate-pulse" />
        
        {/* Core Animated Logo Icon */}
        <div className="relative w-28 h-28 bg-slate-900 border-2 border-blue-500/50 rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.3)]">
          <Cpu className="w-14 h-14 text-cyan-400 animate-pulse" />
          <Activity className="absolute -top-2 -right-2 w-6 h-6 text-emerald-400 animate-bounce" />
        </div>
      </div>

      {/* Title & Tagline */}
      <div className="text-center z-10 max-w-xl px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <Zap className="w-3.5 h-3.5" /> Next-Gen Smart Factory Operations
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-2 bg-gradient-to-r from-white via-slate-200 to-blue-400 bg-clip-text text-transparent">
          FACTORYMIND AI
        </h1>
        <p className="text-sm sm:text-base text-slate-300 font-medium mb-1">
          Multi-Agent Autonomous Predictive Maintenance Platform
        </p>
        <p className="text-xs text-cyan-400 font-semibold tracking-widest uppercase mb-8">
          — PREDICT BEFORE FAILURE —
        </p>

        {/* Progress Bar & Status */}
        <div className="w-full bg-slate-900/90 border border-slate-800 rounded-full h-3 mb-4 p-0.5 shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400 rounded-full transition-all duration-150 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 text-cyan-300">
            <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
            {initMessage}
          </span>
          <span className="font-bold text-white">{progress}%</span>
        </div>
      </div>

      {/* Skip Button */}
      <button
        onClick={onComplete}
        className="absolute bottom-8 right-8 flex items-center gap-2 text-xs text-slate-400 hover:text-white bg-slate-900/80 px-4 py-2 rounded-lg border border-slate-800 hover:border-slate-700 transition-all"
      >
        Skip Loading <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
