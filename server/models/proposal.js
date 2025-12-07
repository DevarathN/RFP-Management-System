import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema({
  rfp_id: { type: mongoose.Schema.Types.ObjectId, ref: "RFP" },
  vendor_id: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
  total_price: Number,
  delivery_days: Number,
  warranty_years: Number,
  payment_terms: String,
  items: [{ name: String, quantity: Number, unit_price: Number }],
  email_from: String,
  email_subject: String,
  email_body: String,
  attachments: [Object],
  ai_summary: String,
  ai_score: Number,
  received_at: { type: Date, default: Date.now },
});

export default mongoose.model("Proposal", proposalSchema);
