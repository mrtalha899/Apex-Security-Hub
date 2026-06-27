import { Router } from "express";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

const router = Router();

const DATA_DIR = join(process.cwd(), "data");
const DATA_FILE = join(DATA_DIR, "feedback.json");
const ADMIN_KEY = process.env["ADMIN_KEY"] ?? "mohsin@admin2026";

interface Feedback {
  id: string;
  name: string;
  message: string;
  timestamp: string;
}

function readFeedback(): Feedback[] {
  try {
    if (!existsSync(DATA_FILE)) return [];
    return JSON.parse(readFileSync(DATA_FILE, "utf-8")) as Feedback[];
  } catch {
    return [];
  }
}

function saveFeedback(items: Feedback[]) {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), "utf-8");
}

router.post("/feedback", (req, res) => {
  const { name, message } = req.body as { name?: string; message?: string };

  if (!name || !message) {
    res.status(400).json({ success: false, error: "Name and message are required." });
    return;
  }

  const items = readFeedback();
  const entry: Feedback = {
    id: Date.now().toString(),
    name: String(name).trim().slice(0, 100),
    message: String(message).trim().slice(0, 2000),
    timestamp: new Date().toISOString(),
  };

  items.unshift(entry);
  saveFeedback(items);

  res.status(201).json({ success: true, message: "Message received. Thank you!" });
});

router.get("/admin/feedback", (req, res) => {
  const key = req.query["key"] as string | undefined;
  if (!key || key !== ADMIN_KEY) {
    res.status(401).json({ success: false, error: "Unauthorized." });
    return;
  }
  const items = readFeedback();
  res.status(200).json({ success: true, total: items.length, feedback: items });
});

router.delete("/admin/feedback/:id", (req, res) => {
  const key = req.query["key"] as string | undefined;
  if (!key || key !== ADMIN_KEY) {
    res.status(401).json({ success: false, error: "Unauthorized." });
    return;
  }
  const items = readFeedback().filter((f) => f.id !== req.params["id"]);
  saveFeedback(items);
  res.status(200).json({ success: true });
});

export default router;
