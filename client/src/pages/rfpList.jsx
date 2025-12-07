import { useEffect, useState } from "react";
import { getRfps } from "../api/rfpapi";
import { Link } from "react-router-dom";
import "./rfplist.css";
export default function RfpList() {
  const [rfps, setRfps] = useState([]);

  useEffect(() => {
    getRfps().then((res) => setRfps(res.data));
  }, []);

  return (
    <div className="rfps-management">
      <h2 className="text-2xl font-semibold mb-4">All RFPs</h2>
      <table className="w-full border rfps">
        <thead className="bg-gray-100">
          <tr>
            <th>Title</th>
            <th>Budget</th>
            <th>Status</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {rfps.map((rfp) => (
            <tr key={rfp._id}>
              <td className="border p-2">{rfp.title}</td>
              <td className="border p-2">${rfp.budget}</td>
              <td className="border p-2">{rfp.status}</td>
              <td className="border p-2">
                <Link to={`/rfps/${rfp._id}`}>View Details</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
