import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProposalsByRfp } from "../api/proposalapi";

export default function ProposalComparison() {
  const { id } = useParams();
  const [proposals, setProposals] = useState([]);

  useEffect(() => {
    getProposalsByRfp(id).then((res) => setProposals(res.data));
  }, [id]);

  if (!proposals.length) return <p>No proposals yet for this RFP.</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Proposal Comparison</h2>
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th>Vendor</th>
            <th>Total Price</th>
            <th>Delivery Days</th>
            <th>Warranty</th>
            <th>Payment Terms</th>
            <th>AI Summary</th>
          </tr>
        </thead>
        <tbody>
          {proposals.map((p) => (
            <tr key={p._id}>
              <td className="border p-2">
                {p.vendor_name || p.vendor_id?.name}
              </td>
              <td className="border p-2">${p.total_price}</td>
              <td className="border p-2">{p.delivery_days}</td>
              <td className="border p-2">{p.warranty_years} years</td>
              <td className="border p-2">{p.payment_terms}</td>
              <td className="border p-2">{p.ai_summary || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Optional: highlight best vendor */}
      {proposals.length > 1 && (
        <div className="mt-4 bg-green-50 border border-green-300 p-3 rounded-lg">
          <p className="font-semibold">
            🧠 AI Recommendation: The vendor with the best offer appears to be{" "}
            <strong>
              {
                proposals.reduce((best, curr) =>
                  curr.ai_score > (best.ai_score || 0) ? curr : best
                ).vendor_name
              }
            </strong>
            .
          </p>
        </div>
      )}
    </div>
  );
}
