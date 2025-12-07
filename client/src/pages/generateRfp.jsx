import { useState } from "react";
import { createRfpFromText } from "../api/rfpapi";
import "./generateRFP.css";
export default function GenerateRfp() {
  const [rfpText, setRfpText] = useState("");
  const [structuredRfp, setStructuredRfp] = useState(null);

  const handleSubmit = async () => {
    try {
      const res = await createRfpFromText(rfpText);
      console.log("res");
      setStructuredRfp(res.data.rfp);
    } catch (err) {
      alert("Error creating RFP");
    }
  };

  return (
    <div className="create-rfp">
      <h2 className="text-2xl font-semibold mb-4">Create RFP from Text</h2>
      <textarea
        className="w-full border p-3 rounded-lg"
        rows={10}
        cols={40}
        placeholder="Describe your procurement need..."
        value={rfpText}
        onChange={(e) => setRfpText(e.target.value)}
      />
      <button
        onClick={() => handleSubmit()}
        className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Generate Structured RFP
      </button>

      {structuredRfp && (
        <div className="mt-6 bg-gray-100 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Structured RFP</h3>
          <pre className="text-sm bg-white p-3 rounded-lg overflow-x-auto">
            {JSON.stringify(structuredRfp, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
