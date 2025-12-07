import express from "express";
import Proposal from "../models/proposal.js";

const router = express.Router();

/**
 * GET proposals for an RFP
 * /api/proposals?rfp_id=...
 */
router.get("/", async (req, res) => {
  const { rfp_id } = req.query;
  const proposals = await Proposal.find({ rfp_id });
  res.json(proposals);
});

export default router;
