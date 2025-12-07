import fs from "fs";
import { google } from "googleapis";
import open from "open";

const SCOPES = [
  "https://www.googleapis.com/auth/gmail.modify",
  "https://www.googleapis.com/auth/gmail.send",
];
const TOKEN_PATH = "token.json";

const creds = JSON.parse(fs.readFileSync("credentials.json"));
const { client_secret, client_id, redirect_uris } = creds.installed;

const oAuth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  "urn:ietf:wg:oauth:2.0:oob"
);

const authUrl = oAuth2Client.generateAuthUrl({
  access_type: "offline",
  scope: SCOPES,
  prompt: "consent", // ✅ REQUIRED
});

console.log("Authorize here:");
console.log(authUrl);

const code = await new Promise((resolve) => {
  open(authUrl);
  process.stdin.once("data", (input) => resolve(input.toString().trim()));
});

const { tokens } = await oAuth2Client.getToken(code);

fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens));
console.log("✅ token.json created");
