import { Router } from "express";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

const router = Router();

const DATA_FILE = join(process.cwd(), "data", "reports.json");
const ADMIN_KEY = process.env["ADMIN_KEY"] ?? "mohsin@admin2026";

function readReports(): Report[] {
  try {
    if (!existsSync(DATA_FILE)) return [];
    return JSON.parse(readFileSync(DATA_FILE, "utf-8")) as Report[];
  } catch {
    return [];
  }
}

function saveReports(reports: Report[]) {
  writeFileSync(DATA_FILE, JSON.stringify(reports, null, 2), "utf-8");
}

interface Report {
  id: string;
  number: string;
  reason: string;
  details: string;
  reporterName: string;
  reporterPhone: string;
  timestamp: string;
}

router.post("/report", (req, res) => {
  const { number, reason, details, reporterName, reporterPhone } = req.body as {
    number?: string;
    reason?: string;
    details?: string;
    reporterName?: string;
    reporterPhone?: string;
  };

  if (!number || !reason) {
    res.status(400).json({ success: false, error: "Number and reason are required." });
    return;
  }

  const reports = readReports();
  const newReport: Report = {
    id: Date.now().toString(),
    number: String(number).trim(),
    reason: String(reason).trim(),
    details: String(details ?? "").trim(),
    reporterName: String(reporterName ?? "").trim().slice(0, 100),
    reporterPhone: String(reporterPhone ?? "").trim().slice(0, 20),
    timestamp: new Date().toISOString(),
  };

  reports.unshift(newReport);
  saveReports(reports);

  res.status(201).json({ success: true, message: "Report submitted. Thank you." });
});

router.get("/admin/reports", (req, res) => {
  const key = req.query["key"] as string | undefined;

  if (!key || key !== ADMIN_KEY) {
    res.status(401).json({ success: false, error: "Unauthorized." });
    return;
  }

  const reports = readReports();
  res.status(200).json({ success: true, total: reports.length, reports });
});

router.delete("/admin/reports/:id", (req, res) => {
  const key = req.query["key"] as string | undefined;
  if (!key || key !== ADMIN_KEY) {
    res.status(401).json({ success: false, error: "Unauthorized." });
    return;
  }

  const reports = readReports().filter((r) => r.id !== req.params["id"]);
  saveReports(reports);
  res.status(200).json({ success: true });
});

export default router;
