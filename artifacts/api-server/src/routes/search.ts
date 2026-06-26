import { Router } from "express";

const router = Router();

const EXTERNAL_API_BASE = "https://adeel.app/api/search";

router.get("/search", async (req, res) => {
  const { phone, cnic } = req.query as { phone?: string; cnic?: string };

  if (!phone && !cnic) {
    res.status(400).json({ success: false, error: "Invalid format – please check your input." });
    return;
  }

  let url: string;
  if (phone) {
    url = `${EXTERNAL_API_BASE}?phone=${encodeURIComponent(String(phone))}`;
  } else {
    url = `${EXTERNAL_API_BASE}?cnic=${encodeURIComponent(String(cnic))}`;
  }

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "MohsinApex-Threats/1.0",
        Accept: "application/json",
      },
    });

    const body = await response.json();

    if (response.status === 400) {
      res.status(400).json({ success: false, error: "Invalid format – please check your input." });
      return;
    }

    if (response.status === 404) {
      res.status(404).json({
        success: false,
        error: "No record found. SIM may be post-2022 or inactive.",
      });
      return;
    }

    if (!response.ok) {
      res.status(502).json({
        success: false,
        error: "Service temporarily unavailable. Please try again later.",
      });
      return;
    }

    res.status(200).json(body);
  } catch {
    res.status(502).json({
      success: false,
      error: "Service temporarily unavailable. Please try again later.",
    });
  }
});

export default router;
