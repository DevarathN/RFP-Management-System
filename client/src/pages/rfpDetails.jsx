import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRfps, sendRfp } from "../api/rfpapi";
import VendorTable from "../components/VendorTable";
import "./rfpDetails.css";
export default function RfpDetails() {
  const { id } = useParams();
  const [rfp, setRfp] = useState(null);
  const [selectedVendors, setSelectedVendors] = useState([]);

  useEffect(() => {
    getRfps().then((res) => {
      const found = res.data.find((r) => r._id === id);
      setRfp(found);
    });
  }, [id]);

  const handleSend = async () => {
    await sendRfp(id, selectedVendors);
    if (selectedVendors.length === 0) {
      alert("No vendors selected!");
      return;
    }
    console.log("Selected vendors being sent:", selectedVendors);

    alert("RFP sent successfully!");
  };

  if (!rfp) return <p>Loading RFP...</p>;

  return (
    <div className="max-w-3xl mx-auto rfp-details">
      <h2 className="text-2xl font-bold mb-2">{rfp.title}</h2>
      <p className="text-gray-700 mb-4">{rfp.description}</p>

      <div className="bg-gray-100 p-3 rounded-lg mb-4">
        <p>
          <strong>Budget:</strong> ${rfp.budget}
        </p>
        <p>
          <strong>Delivery timeline:</strong> {rfp.delivery_timeline_days} days
        </p>
        <p>
          <strong>Status:</strong> {rfp.status}
        </p>
      </div>

      <VendorTable onSelect={setSelectedVendors} />

      <button onClick={handleSend} className="send-rfp-vendors-btn">
        Send RFP to Selected Vendors
      </button>
    </div>
  );
}
