const STORAGE_KEY = "factorymind_reports_history";

export function getReportHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error("Failed to read report history from LocalStorage:", e);
    return [];
  }
}

export function saveReportToHistory(report) {
  if (!report) return [];
  try {
    const current = getReportHistory();
    // avoid duplicates by executionId or reportId
    const filtered = current.filter(r => r.executionId !== report.executionId && r.reportId !== report.reportId);
    const updated = [report, ...filtered];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated.slice(0, 50))); // Keep last 50
    return updated;
  } catch (e) {
    console.error("Failed to save report to LocalStorage:", e);
    return [];
  }
}

export function deleteReportFromHistory(executionId) {
  try {
    const current = getReportHistory();
    const updated = current.filter(r => r.executionId !== executionId && r.reportId !== executionId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Failed to delete report from LocalStorage:", e);
    return [];
  }
}

export function clearReportHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  } catch (e) {
    return [];
  }
}
