import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AGENT_TITLES = {
  1: "Agent 1 - Failure Prediction",
  2: "Agent 2 - Maintenance Decision",
  3: "Agent 3 - Root Cause Analysis",
  4: "Agent 4 - Technician Assignment",
  5: "Agent 5 - Work Order Management",
  6: "Agent 6 - Spare Parts and Inventory",
  7: "Agent 7 - Maintenance Scheduling",
  8: "Agent 8 - Cost Estimation",
  9: "Agent 9 - Notification and Reporting",
  10: "Agent 10 - Executive Decision"
};

const AGENT_FILE_SLUGS = {
  1: "Failure-Prediction",
  2: "Maintenance-Decision",
  3: "Root-Cause-Analysis",
  4: "Technician-Assignment",
  5: "Work-Order",
  6: "Inventory",
  7: "Scheduling",
  8: "Cost-Estimation",
  9: "Notification",
  10: "Executive-Decision"
};

export function generateAgentPdf(agentNumber, agentData, machineData = {}) {
  try {
    const doc = new jsPDF();

    // Header Styling
    doc.setFillColor(15, 23, 42); // Deep Navy
    doc.rect(0, 0, 210, 35, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("FACTORYMIND AI", 14, 18);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Multi-Agent Autonomous Predictive Maintenance Platform", 14, 26);

    const title = AGENT_TITLES[agentNumber] || `Agent ${agentNumber} Output Report`;
    doc.setFontSize(14);
    doc.setTextColor(59, 130, 246);
    doc.text(title, 14, 48);

    doc.setLineWidth(0.5);
    doc.setDrawColor(226, 232, 240);
    doc.line(14, 52, 196, 52);

    // Machine Summary Box
    doc.setFillColor(248, 250, 252);
    doc.rect(14, 56, 182, 32, "F");
    doc.rect(14, 56, 182, 32, "S");

    doc.setFontSize(10);
    doc.setTextColor(51, 65, 85);
    doc.setFont("helvetica", "bold");
    doc.text(`Machine ID: ${machineData.machineId || "MC-007"}`, 18, 64);
    doc.text(`Machine Name: ${machineData.machineName || "Hydraulic Press"}`, 18, 72);
    doc.text(`Alert ID: ${machineData.alertId || "ALT-MC007-004"}`, 18, 80);

    doc.text(`Risk Level: ${machineData.riskLevel || "Critical"}`, 110, 64);
    doc.text(`Failure Risk: ${machineData.failureRisk ?? 99}%`, 110, 72);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 110, 80);

    // Agent Specific Data Table
    const tableData = [];
    if (agentData && typeof agentData === "object") {
      Object.entries(agentData).forEach(([key, val]) => {
        if (key === "status" || key === "executionTime") return;
        let displayVal = val;
        if (Array.isArray(val)) {
          displayVal = val.map(item => typeof item === "object" ? JSON.stringify(item) : item).join("\n• ");
          displayVal = "• " + displayVal;
        } else if (typeof val === "object" && val !== null) {
          displayVal = JSON.stringify(val, null, 2);
        }
        const formattedKey = key.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase());
        tableData.push([formattedKey, String(displayVal)]);
      });
    }

    const autoTableFn = typeof doc.autoTable === "function" ? doc.autoTable.bind(doc) : (opts) => autoTable(doc, opts);

    autoTableFn({
      startY: 94,
      head: [["Agent Parameter", "Output Details"]],
      body: tableData,
      theme: "striped",
      headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: "bold" },
      styles: { fontSize: 9, cellPadding: 4, overflow: "linebreak" },
      columnStyles: {
        0: { cellWidth: 60, fontStyle: "bold" },
        1: { cellWidth: 122 }
      }
    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text(`FactoryMind AI System Generated Report • Page ${i} of ${pageCount}`, 14, 285);
      doc.text(`Confidential Industrial Telemetry`, 150, 285);
    }

    const slug = AGENT_FILE_SLUGS[agentNumber] || `Agent-${agentNumber}`;
    const fileName = `FactoryMind-Agent-${agentNumber}-${slug}.pdf`;
    doc.save(fileName);
    return fileName;
  } catch (err) {
    console.error("Agent PDF generation error:", err);
    alert(`Unable to download Agent ${agentNumber} PDF: ` + err.message);
  }
}
