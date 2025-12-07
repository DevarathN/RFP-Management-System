import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  specs: String,
  unit_price: Number,
});

const rfpSchema = new mongoose.Schema({
  title: String,
  description: String,
  budget: Number,
  delivery_timeline_days: Number,
  items: [itemSchema],
  payment_terms: String,
  warranty_requirement_years: Number,
  status: { type: String, default: "draft" }, // draft | sent | closed
  selected_vendors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Vendor" }],
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

export default mongoose.model("RFP", rfpSchema);
