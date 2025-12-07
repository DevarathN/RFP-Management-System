import axios from "axios";

/**
 * 🧠 1. Generate structured RFP from natural-language input
 */
export async function generateStructuredRfp(rfp_text) {
  const prompt = `
You are an AI assistant that converts natural-language procurement requests into structured RFP JSON.

Input:
${rfp_text}

Return ONLY valid JSON in this format:

{
  "title": "",
  "description": "",
  "budget": 0,
  "delivery_timeline_days": 0,
  "items": [
    { "name": "", "quantity": 0, "specs": "" }
  ],
  "payment_terms": "",
  "warranty_requirement_years": 0
}
`;

  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "mistral",
      prompt,
      stream: false,
    });

    let raw = response.data.response.trim();

    // Extract JSON only (ignore explanations)
    const firstBrace = raw.indexOf("{");
    const lastBrace = raw.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1) {
      throw new Error("No JSON found from AI output");
    }

    raw = raw.slice(firstBrace, lastBrace + 1);

    // ✅ Remove math expressions if any
    raw = raw.replace(/\([^)]*\)/g, "");

    // ✅ Fix trailing commas
    raw = raw.replace(/,\s*}/g, "}");
    raw = raw.replace(/,\s*]/g, "]");

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      console.error("AI RAW OUTPUT:", raw);
      throw err;
    }

    return parsed;
  } catch (error) {
    console.error("Error generating structured RFP:", error.message);
    throw new Error("Failed to generate structured RFP");
  }
}

/**
 * 🤖 2. Parse vendor email into structured proposal data
 */
export async function parseVendorResponse(emailText) {
  const prompt = `
You are a strict JSON generator.

Extract structured vendor proposal data from the text below.

Rules:
- Output ONLY valid JSON
- Do NOT use calculations
- Do NOT include expressions
- Do NOT include markdown
- Do NOT include explanations
- All numbers must be literals
- Use double quotes only
- No trailing commas

Email:
${emailText}

Format:

{
  "vendor_name": "",
  "items": [
    {"name": "", "quantity": 0, "unit_price": 0}
  ],
  "total_price": 0,
  "delivery_days": 0,
  "warranty_years": 0,
  "payment_terms": ""
}
`;

  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "mistral",
      prompt,
      stream: false,
    });

    const output = response.data.response.trim();
    const jsonStart = output.indexOf("{");
    const jsonEnd = output.lastIndexOf("}");
    const jsonString = output.slice(jsonStart, jsonEnd + 1);

    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Error parsing vendor response:", error.message);
    throw new Error("Failed to parse vendor email");
  }
}
