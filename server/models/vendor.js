import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({
  name: String,
  contact_name: String,
  email: String,
  category: String,
  rating: Number,
  phone: String,
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model("Vendor", vendorSchema);
