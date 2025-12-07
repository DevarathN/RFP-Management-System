import express from "express";
import RFP from "../models/Rfp.js";
import Vendor from "../models/vendor.js";
import { sendEmail } from "../utils/email.js";
import { generateStructuredRfp } from "../utils/ai.js";
import { simulateVendors } from "../utils/vendorbot.js";

const router = express.Router();

/**
 * 🧠 Create a structured RFP from natural language text using Mistral
 * POST /api/rfps/from-text
 * Body: { rfp_text: "I need 20 laptops and 15 monitors..." }
 */
router.post("/from-text", async (req, res) => {
  try {
    const { rfp_text } = req.body;

    if (!rfp_text) {
      return res.status(400).json({ error: "rfp_text is required" });
    }

    // Generate structured RFP via AI (Mistral through Ollama)
    const structured = await generateStructuredRfp(rfp_text);

    // Save structured RFP to database
    const rfp = new RFP(structured);
    await rfp.save();

    res.status(201).json({
      message: "RFP created successfully from natural language input",
      rfp,
    });
  } catch (error) {
    console.error("❌ Error creating RFP:", error.message);
    res.status(500).json({ error: "Failed to create RFP from text" });
  }
});

/**
 * 🧱 Create RFP manually (structured JSON)
 * POST /api/rfps
 */
router.post("/", async (req, res) => {
  try {
    const rfp = new RFP(req.body);
    await rfp.save();
    res.status(201).json(rfp);
  } catch (err) {
    console.error("❌ Error saving RFP:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * 📋 Get all RFPs
 * GET /api/rfps
 */
router.get("/", async (req, res) => {
  try {
    const rfps = await RFP.find().populate("selected_vendors");
    res.json(rfps);
  } catch (err) {
    console.error("❌ Error fetching RFPs:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * 📄 Get a single RFP by ID
 * GET /api/rfps/:id
 */
router.get("/:id", async (req, res) => {
  try {
    const rfp = await RFP.findById(req.params.id).populate("selected_vendors");
    if (!rfp) return res.status(404).json({ error: "RFP not found" });
    res.json(rfp);
  } catch (err) {
    console.error("❌ Error fetching RFP:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * 📤 Send RFP to selected vendors via email
 * POST /api/rfps/:id/send
 * Body: { vendors: [vendorId1, vendorId2, ...] }
 */
router.post("/:id/send", async (req, res) => {
  try {
    const rfpId = req.params.id;
    const vendorIds = req.body.vendors;

    if (!Array.isArray(vendorIds) || vendorIds.length === 0) {
      return res.status(400).json({ error: "Vendors array is required" });
    }

    const rfp = await RFP.findById(rfpId);
    if (!rfp) return res.status(404).json({ error: "RFP not found" });

    const vendors = await Vendor.find({ _id: { $in: vendorIds } });

    // Update RFP status
    rfp.selected_vendors = vendorIds;
    rfp.status = "sent";
    await rfp.save();

    // Send email to each vendor
    for (const vendor of vendors) {
      await sendEmail({
        to: vendor.email,
        subject: `RFP ID: ${rfp._id} | ${rfp.title}`,
        text: `Hello ${
          vendor.contact_name || vendor.name
        },\n\nPlease submit a proposal for the following RFP:\n\n${
          rfp.description
        }\n\nBudget: $${rfp.budget}\nDelivery: ${
          rfp.delivery_timeline_days
        } days\nPayment Terms: ${
          rfp.payment_terms
        }\n\nBest regards,\nProcurement Team`,
      });
    }
    simulateVendors(rfp, vendors);

    res.json({ message: "RFP sent successfully to selected vendors!" });
  } catch (err) {
    console.error("❌ Error sending RFP:", err.message);
    res.status(500).json({ error: "Failed to send RFP emails" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const rfp = await RFP.findByIdAndDelete(req.params.id);
    if (!rfp) return res.status(404).json({ error: "RFP not found" });
    res.json({ message: "RFP deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting RFP:", err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
