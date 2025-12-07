import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";

import rfpRoutes from "./routes/rfps.js";
import vendorRoutes from "./routes/vendors.js";
import emailRoutes from "./routes/email.js";
import proposalRoutes from "./routes/proposal.js";
import { startGmailListener } from "./utils/gmailOauthListener.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/rfps", rfpRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/proposals", proposalRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  )
  .catch((err) => console.error(err));
startGmailListener();
