import fs from "fs";
import { google } from "googleapis";
import Proposal from "../models/proposal.js";
import RFP from "../models/Rfp.js";
import { parseVendorResponse } from "./ai.js";

const creds = JSON.parse(fs.readFileSync("credentials.json"));
const tokens = JSON.parse(fs.readFileSync("token.json"));

const { client_secret, client_id, redirect_uris } = creds.installed;

const oAuth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  redirect_uris[0]
);
oAuth2Client.setCredentials(tokens);

const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

export async function startGmailListener() {
  console.log("📥 Gmail API listening...");

  setInterval(async () => {
    const res = await gmail.users.messages.list({
      userId: "me",
      q: "is:unread",
    });

    for (const msgRef of res.data.messages || []) {
      const msg = await gmail.users.messages.get({
        userId: "me",
        id: msgRef.id,
        format: "full",
      });

      const headers = msg.data.payload.headers;
      const subject = headers.find((h) => h.name === "Subject")?.value || "";
      const from = headers.find((h) => h.name === "From")?.value || "";

      let body = "";
      const part = msg.data.payload.parts?.find(
        (p) => p.mimeType === "text/plain"
      );
      if (part?.body?.data) {
        body = Buffer.from(part.body.data, "base64").toString("utf-8");
      }

      const match = subject.match(/RFP ID:\s*(\w+)/);
      if (!match) continue;

      const rfp_id = match[1];
      const parsed = await parseVendorResponse(body);

      await Proposal.create({ rfp_id, ...parsed });

      await gmail.users.messages.modify({
        userId: "me",
        id: msgRef.id,
        requestBody: { removeLabelIds: ["UNREAD"] },
      });

      console.log("✅ Proposal saved from:", from);
    }
  }, 20000);
}
