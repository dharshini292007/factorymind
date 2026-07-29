import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Cpu, ShieldCheck, Lock, User, Radio, ArrowRight, Activity, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";

export function LoginPage() {
  const [employeeId, setEmployeeId] = useState("admin");
  const [password, setPassword] = useState("factory123");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const res = login(employeeId, password, remember);
      setLoading(false);

      if (res.success) {
        addToast("Authentication Successful. Welcome to FactoryMind AI Command Center.", "success");
        navigate("/dashboard");
      } else {
        setError(res.message);
        addToast(res.message, "error");
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dark Industrial Grid Background */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl">
        {/* Left Info Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-500/50 flex items-center justify-center shadow-lg">
                <Cpu className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-white tracking-tight">FACTORYMIND AI</h1>
                <p className="text-[10px] text-cyan-400 font-mono">AUTONOMOUS INDUSTRIAL OS</p>
              </div>
            </div>

            <div className="space-y-4 my-8">
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Enterprise Grade Multi-Agent Autonomous Predictive Maintenance Platform</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <Radio className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 animate-pulse" />
                <span>Live Integrated n8n 10-Agent Production Webhook Gateway</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <Activity className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Predict Machine Failure & Dispatch Technicians Before Shutdown</span>
              </div>
            </div>
          </div>

          {/* Connection Status Box */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">System Access:</span>
              <span className="text-emerald-400 font-bold">Secure SSL</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">n8n Gateway:</span>
              <span className="text-cyan-400 font-bold">Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Server Clock:</span>
              <span className="text-white font-bold">{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-1">Employee Portal Access</h2>
            <p className="text-xs text-slate-400">Sign in with your authorized industrial personnel credentials.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Employee ID
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="e.g. admin"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                  required
                />
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">Demo ID: <code className="text-cyan-400">admin</code></span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Secure Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                  required
                />
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">Demo Password: <code className="text-cyan-400">factory123</code></span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-800 text-blue-600 focus:ring-0"
                />
                <span>Remember credentials</span>
              </label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Contact plant system administrator for credentials reset."); }} className="text-cyan-400 hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
            >
              {loading ? (
                <span>Authenticating Personnel...</span>
              ) : (
                <>
                  <span>Sign In to Industrial  Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
