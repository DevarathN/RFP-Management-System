import imaps from "imap-simple";
import { simpleParser } from "mailparser";
import Proposal from "../models/proposal.js";
import RFP from "../models/Rfp.js";
import { parseVendorResponse } from "./ai.js";

const config = {
  imap: {
    user: process.env.EMAIL_USER,
    password: process.env.EMAIL_PASS,
    host: process.env.IMAP_HOST,
    port: process.env.IMAP_PORT,
    tls: true,
    authTimeout: 10000,
  },
};

export async function startGmailListener() {
  const connection = await imaps.connect(config);
  await connection.openBox("INBOX");

  console.log("📥 Gmail inbox connected");

  setInterval(async () => {
    console.log("🔍 Checking inbox...");

    const results = await connection.search(["UNSEEN"], {
      bodies: ["HEADER", "TEXT"],
      markSeen: true,
    });

    for (const res of results) {
      const part = res.parts.find((p) => p.which === "TEXT");
      const parsed = await simpleParser(part.body);

      const emailText = parsed.text;
      const subject = parsed.subject || "";

      console.log("📨 New Email Received:", subject);

      // Find RFP ID from subject line (IMPORTANT)
      // Example subject: "RFP ID: 665abc123456 | Quote"
      const match = subject.match(/RFP ID:\s*(\w+)/);
      if (!match) continue;

      const rfp_id = match[1];
      const rfp = await RFP.findById(rfp_id);
      if (!rfp) continue;

      const parsedProposal = await parseVendorResponse(emailText);

      const proposal = new Proposal({
        rfp_id,
        ...parsedProposal,
      });

      await proposal.save();

      console.log("✅ Proposal saved from:", parsedProposal.vendor_name);
    }
  }, 20000); // poll every 20s
}
