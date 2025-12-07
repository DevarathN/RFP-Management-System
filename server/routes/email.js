import express from "express";
import Proposal from "../models/proposal.js";
import RFP from "../models/Rfp.js";
import { parseVendorResponse } from "../utils/ai.js";

const router = express.Router();

/**
 * Simulated vendor reply ingestion
 * POST /api/email/inbound
 */
router.post("/inbound", async (req, res) => {
  try {
    const { emailText, rfp_id } = req.body;

    if (!emailText || !rfp_id) {
      return res
        .status(400)
        .json({ error: "emailText and rfp_id are required" });
    }

    // Ensure RFP exists
    const rfp = await RFP.findById(rfp_id);
    if (!rfp) return res.status(404).json({ error: "RFP not found" });

    // Use AI to parse email
    const parsed = await parseVendorResponse(emailText);

    // Save proposal
    const proposal = new Proposal({
      rfp_id,
      ...parsed,
    });

    await proposal.save();

    res.json({
      message: "Vendor reply parsed and stored",
      proposal,
    });
  } catch (err) {
    console.error("❌ Inbound Email Parse Error:", err.message);
    res.status(500).json({ error: "Failed to parse vendor email" });
  }
});

export default router;
