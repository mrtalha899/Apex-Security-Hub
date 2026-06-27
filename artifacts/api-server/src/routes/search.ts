import { Router } from "express";

const router = Router();

const EXTERNAL_API_BASE = "https://adeel.app/api/search";

const BLOCKED_NUMBERS = new Set([
  "03254834280",
  "3254834280",
  "923254834280",
  "03014219083",
  "3014219083",
  "923014219083",
  "03228693446",
  "3228693446",
  "923228693446",
  "03316016644",
  "3316016644",
  "923316016644",
  "03271550325",
  "3271550325",
  "923271550325",
]);

const BLOCKED_MESSAGE =
  "This number is classified and cannot be queried through this system. Access to its records has been restricted by the administrator. Please try a different number.";

router.get("/search", async (req, res) => {
  const { phone, cnic } = req.query as { phone?: string; cnic?: string };

  if (!phone && !cnic) {
    res.status(400).json({ success: false, error: "Invalid format – please check your input." });
    return;
  }

  if (phone && BLOCKED_NUMBERS.has(String(phone).trim())) {
    res.status(403).json({ success: false, error: BLOCKED_MESSAGE });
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
        error: "No data found for this entry. Our database covers SIM registrations and CNICs up to 2022. Numbers registered after 2022 or completely inactive SIMs may not appear in results.",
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
