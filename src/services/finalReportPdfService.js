import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";

export function generateFinalReportPdf(workflowData) {
  if (!workflowData) return;

  const doc = new jsPDF();

  const machine = workflowData.machine || {};
  const agent1 = workflowData.agent1 || {};
  const agent2 = workflowData.agent2 || {};
  const agent3 = workflowData.agent3 || {};
  const agent4 = workflowData.agent4 || {};
  const agent5 = workflowData.agent5 || {};
  const agent6 = workflowData.agent6 || {};
  const agent7 = workflowData.agent7 || {};
  const agent8 = workflowData.agent8 || {};
  const agent9 = workflowData.agent9 || {};
  const agent10 = workflowData.agent10 || {};

  // COVER / HEADER
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 42, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("FACTORYMIND AI", 14, 20);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(
    "Multi-Agent Autonomous Predictive Maintenance Operations Platform",
    14,
    28
  );

  doc.text(
    `Execution ID: ${workflowData.executionId || "EXEC-104928"}`,
    14,
    35
  );

  doc.setFontSize(13);
  doc.setTextColor(59, 130, 246);
  doc.setFont("helvetica", "bold");
  doc.text("COMPLETE CONSOLIDATED MAINTENANCE REPORT", 14, 52);

  doc.setLineWidth(0.5);
  doc.setDrawColor(226, 232, 240);
  doc.line(14, 56, 196, 56);

  // SECTION 1: MACHINE TELEMETRY & STATUS
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.text("1. Machine Telemetry & Operational Metrics", 14, 64);

  const metaData = [
    [
      "Machine ID",
      machine.machineId || "MC-007",
      "Risk Level",
      machine.riskLevel || "Critical",
    ],
    [
      "Machine Name",
      machine.machineName || "Hydraulic Press",
      "Failure Risk",
      `${machine.failureRisk ?? 99}%`,
    ],
    [
      "Temperature",
      `${machine.temperature ?? 98} °C`,
      "Health Score",
      `${machine.healthScore ?? 5} / 100`,
    ],
    [
      "Vibration",
      `${machine.vibration ?? 12.4} mm/s`,
      "Predicted Component",
      machine.predictedComponent || "Hydraulic Pump",
    ],
    [
      "Current",
      `${machine.current ?? 24.8} A`,
      "Alert ID",
      machine.alertId || "ALT-MC007-004",
    ],
    [
      "RPM / Voltage",
      `${machine.rpm ?? 1320} RPM / ${machine.voltage ?? 226} V`,
      "Generated Date",
      new Date().toLocaleString(),
    ],
  ];

  autoTable(doc, {
    startY: 68,
    body: metaData,
    theme: "plain",
    margin: { left: 14, right: 14 },
    styles: {
      fontSize: 8.5,
      cellPadding: 2.5,
      overflow: "linebreak",
    },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 32 },
      1: { cellWidth: 52 },
      2: { fontStyle: "bold", cellWidth: 32 },
      3: { cellWidth: 66 },
    },
  });

  // SECTION 2: 10-AGENT MULTI-AGENT SUMMARY
  let currentY = doc.lastAutoTable.finalY + 8;

  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.text("2. Autonomous 10-Agent Workflow Decisions", 14, currentY);

  const agentSummaryRows = [
    [
      "Agent 1 - Failure Prediction",
      agent1.failurePrediction || "Critical failure risk 99%",
    ],
    [
      "Agent 2 - Maintenance Decision",
      `${agent2.maintenanceDecision || "Immediate Maintenance"} (Priority: ${
        agent2.priority || "Critical"
      })`,
    ],
    [
      "Agent 3 - Root Cause Analysis",
      agent3.primaryRootCause || "Hydraulic pump valve cavitation",
    ],
    [
      "Agent 4 - Technician Assignment",
      `${agent4.assignedWorker || "Marcus Vance"} (${
        agent4.workerId || "WRK-001"
      }) - ${agent4.primarySkill || "Hydraulic Systems"}`,
    ],
    [
      "Agent 5 - Work Order",
      `${agent5.workOrderId || "WO-001"} - ${
        agent5.workOrderType || "Emergency Repair"
      }`,
    ],
    [
      "Agent 6 - Spare Parts",
      `${agent6.availableParts || "Available"} (${
        agent6.warehouseLocation || "Warehouse A"
      })`,
    ],
    [
      "Agent 7 - Schedule",
      `${agent7.scheduledDate || "Today"} ${
        agent7.scheduledStartTime || "10:00 AM"
      } (${agent7.downtimeEstimate || "4 Hours"})`,
    ],
    [
      "Agent 8 - Cost Estimation",
      `Estimated Cost: ${
        agent8.finalEstimatedCost || "$3,800.00"
      } | Est. Savings: ${agent8.costSavingEstimate || "$81,200.00"}`,
    ],
    [
      "Agent 9 - Telegram Alert",
      `Telegram Status: ${agent9.telegramStatus || "Sent"} (${
        agent9.sentTime || new Date().toLocaleTimeString()
      })`,
    ],
    [
      "Agent 10 - Executive Decision",
      `${agent10.plantApprovalStatus || "APPROVED"}: ${
        agent10.finalExecutiveDecision ||
        "Authorize Emergency Predictive Overhaul"
      }`,
    ],
  ];

  autoTable(doc, {
    startY: currentY + 4,
    head: [["Agent Orchestrator", "Key Decision & Output"]],
    body: agentSummaryRows,
    theme: "striped",
    margin: { left: 14, right: 14 },
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
    },
    styles: {
      fontSize: 8,
      cellPadding: 3,
      overflow: "linebreak",
    },
    columnStyles: {
      0: {
        cellWidth: 55,
        fontStyle: "bold",
      },
      1: {
        cellWidth: 127,
      },
    },
  });

  // SECTION 3: ASSIGNED TECHNICIAN DETAILED PROFILE
  currentY = doc.lastAutoTable.finalY + 8;

  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.text(
    "3. Assigned Maintenance Technician Profile (Agent 4 Match)",
    14,
    currentY
  );

  const workerDetails = [
    [
      "Worker ID",
      agent4.workerId || "WRK-001",
      "Full Name",
      agent4.assignedWorker || "Marcus Vance",
    ],
    [
      "Phone Number",
      agent4.phoneNumber || "+1 (555) 019-2831",
      "Email",
      agent4.email || "marcus.vance@industrial.io",
    ],
    [
      "Primary Skill",
      agent4.primarySkill || "Hydraulic Systems",
      "Secondary Skill",
      agent4.secondarySkill || "Mechanical Maintenance",
    ],
    [
      "Assigned Shift",
      agent4.assignedShift || "Morning Shift",
      "Shift Hours",
      agent4.workingHours || "06:00 AM - 02:00 PM",
    ],
    [
      "Experience",
      `${agent4.experienceYears || 12} Years`,
      "Certification",
      agent4.certification || "Certified Hydraulic Master",
    ],
    [
      "Match Score",
      agent4.matchScore || "98.5%",
      "Assignment Rationale",
      agent4.assignmentReason ||
        "Highest hydraulic rating with available shift slot.",
    ],
  ];

  autoTable(doc, {
    startY: currentY + 4,
    body: workerDetails,
    theme: "grid",
    margin: { left: 14, right: 14 },
    styles: {
      fontSize: 8,
      cellPadding: 2.5,
      overflow: "linebreak",
    },
    columnStyles: {
      0: {
        fontStyle: "bold",
        cellWidth: 32,
      },
      1: {
        cellWidth: 52,
      },
      2: {
        fontStyle: "bold",
        cellWidth: 32,
      },
      3: {
        cellWidth: 66,
      },
    },
  });

  // SECTION 4: COST BREAKDOWN & ROI
  currentY = doc.lastAutoTable.finalY + 8;

  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.text(
    "4. Financial Cost Estimation & ROI Analysis (Agent 8)",
    14,
    currentY
  );

  const costData = [
    ["Spare Parts Cost", agent8.sparePartsCost || "$1,850.00"],
    ["Labour Cost", agent8.labourCost || "$1,120.00"],
    ["Tool & Equipment Cost", agent8.toolCost || "$180.00"],
    ["Planned Downtime Cost", agent8.downtimeCost || "$4,500.00"],
    ["Hydro-Testing & Audit", agent8.testingCost || "$250.00"],
    ["Total Repair Cost", agent8.finalEstimatedCost || "$3,800.00"],
    [
      "Catastrophic Failure Avoidance",
      agent8.costSavingEstimate || "$81,200.00",
    ],
  ];

  autoTable(doc, {
    startY: currentY + 4,
    head: [["Cost Item", "Estimated Value ($)"]],
    body: costData,
    theme: "striped",
    margin: { left: 14, right: 14 },
    headStyles: {
      fillColor: [59, 130, 246],
      textColor: [255, 255, 255],
    },
    styles: {
      fontSize: 8,
      cellPadding: 2.5,
      overflow: "linebreak",
    },
    columnStyles: {
      0: {
        cellWidth: 100,
        fontStyle: "bold",
      },
      1: {
        cellWidth: 82,
      },
    },
  });

  // SECTION 5: EXECUTIVE APPROVAL & SIGN-OFF
  currentY = doc.lastAutoTable.finalY + 8;

  if (currentY > 260) {
    doc.addPage();
    currentY = 20;
  }

  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.text("5. Plant Level Executive Sign-Off (Agent 10)", 14, currentY);

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(51, 65, 85);

  const statusText = `Status: ${
    agent10.plantApprovalStatus || "APPROVED FOR EXECUTION"
  }`;

  const decisionText = `Decision: ${
    agent10.finalExecutiveDecision ||
    "Authorize Emergency Predictive Overhaul of MC-007 Hydraulic Press."
  }`;

  const conclusionText = `AI Conclusion: ${
    agent10.finalConclusion ||
    "Autonomous AI workflow completed execution successfully."
  }`;

  doc.text(statusText, 14, currentY + 7);

  const decisionLines = doc.splitTextToSize(decisionText, 180);
  doc.text(decisionLines, 14, currentY + 14);

  const decisionHeight = decisionLines.length * 5;

  const conclusionLines = doc.splitTextToSize(conclusionText, 180);
  doc.text(
    conclusionLines,
    14,
    currentY + 18 + decisionHeight
  );

  // FOOTER ON ALL PAGES
  const pageCount = doc.internal.getNumberOfPages();

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);

    doc.setDrawColor(226, 232, 240);
    doc.line(14, 280, 196, 280);

    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);

    doc.text(
      `FactoryMind AI Consolidated Report - Page ${i} of ${pageCount}`,
      14,
      286
    );

    doc.text(
      "n8n Integrated Webhook Workflow Telemetry",
      125,
      286
    );
  }

  const fileName = `FactoryMind-Complete-Maintenance-Report-${
    machine.machineId || "MC-007"
  }.pdf`;

  doc.save(fileName);

  return fileName;
}