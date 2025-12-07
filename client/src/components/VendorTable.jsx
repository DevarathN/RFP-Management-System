import { useState, useEffect } from "react";
import { getVendors } from "../api/vendorapi";

export default function VendorTable({ onSelect }) {
  const [vendors, setVendors] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    getVendors().then((res) => setVendors(res.data));
  }, []);

  const handleSelect = (vendorId) => {
    setSelected((prev) => {
      const updated = prev.includes(vendorId)
        ? prev.filter((id) => id !== vendorId)
        : [...prev, vendorId];

      onSelect(updated);
      console.log(updated);
      return updated;
    });
  };

  return (
    <div className="bg-gray-50 p-3 rounded-lg">
      <h3 className="text-lg font-semibold mb-2">Select Vendors</h3>
      <table className="w-full border vendors">
        <thead className="bg-gray-100">
          <tr>
            <th></th>
            <th>Name</th>
            <th>Email</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((v) => (
            <tr key={v._id}>
              <td className="border p-2 text-center">
                <input
                  type="checkbox"
                  checked={selected.includes(v._id)}
                  onChange={() => handleSelect(v._id)}
                />
              </td>
              <td className="border p-2">{v.name}</td>
              <td className="border p-2">{v.email}</td>
              <td className="border p-2">{v.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
