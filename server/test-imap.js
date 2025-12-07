import { env } from "@xenova/transformers";
import imaps from "imap-simple";

const config = {
  imap: {
    user: process.env.EMAIL_USER,
    password: process.env.EMAIL_PASS,
    host: "imap.gmail.com",
    port: 993,
    tls: true,

    // ✅ Add this block:
    tlsOptions: {
      rejectUnauthorized: false,
    },

    authTimeout: 10000,
  },
};

(async () => {
  try {
    const conn = await imaps.connect(config);
    await conn.openBox("INBOX");
    console.log("✅ IMAP CONNECTED SUCCESSFULLY");
    process.exit();
  } catch (err) {
    console.error("❌ IMAP FAILED:", err.message);
  }
})();
