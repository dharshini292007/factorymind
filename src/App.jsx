import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { WorkflowProvider } from "./context/WorkflowContext";
import { NotificationProvider } from "./context/NotificationContext";
import { SplashScreen } from "./components/SplashScreen";
import { MainLayout } from "./layouts/MainLayout";

import { LoginPage } from "./pages/LoginPage";
import { Dashboard } from "./pages/Dashboard";
import { LiveMonitoringPage } from "./pages/LiveMonitoringPage";
import { MachineDatabase } from "./pages/MachineDatabase";
import { WorkerDatabase } from "./pages/WorkerDatabase";
import { RunAnalysisPage } from "./pages/RunAnalysisPage";
import { ExecutionCenter } from "./pages/ExecutionCenter";
import { AgentDetailPage } from "./pages/AgentDetailPage";
import { FinalReportPage } from "./pages/FinalReportPage";
import { IndividualAgentReportsPage } from "./pages/IndividualAgentReportsPage";
import { TelegramPreviewPage } from "./pages/TelegramPreviewPage";
import { ReportHistoryPage } from "./pages/ReportHistoryPage";
import { MaintenanceHistoryPage } from "./pages/MaintenanceHistoryPage";
import { SettingsPage } from "./pages/SettingsPage";
import { HelpDocPage } from "./pages/HelpDocPage";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <AuthProvider>
      <NotificationProvider>
        <WorkflowProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginPage />} />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <MainLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="live-monitoring" element={<LiveMonitoringPage />} />
                <Route path="machines" element={<MachineDatabase />} />
                <Route path="workers" element={<WorkerDatabase />} />
                <Route path="run-analysis" element={<RunAnalysisPage />} />
                <Route path="execution-center" element={<ExecutionCenter />} />
                <Route path="agents/:id" element={<AgentDetailPage />} />
                <Route path="final-report" element={<FinalReportPage />} />
                <Route path="individual-reports" element={<IndividualAgentReportsPage />} />
                <Route path="telegram-preview" element={<TelegramPreviewPage />} />
                <Route path="report-history" element={<ReportHistoryPage />} />
                <Route path="maintenance-history" element={<MaintenanceHistoryPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="help" element={<HelpDocPage />} />
              </Route>

              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </BrowserRouter>
        </WorkflowProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}
