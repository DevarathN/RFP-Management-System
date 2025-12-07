import { useState, useEffect } from "react";
import { getVendors, addVendor } from "../api/vendorapi";
import "./vendorManagement.css";
export default function VendorManagement() {
  const [vendors, setVendors] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [newVendor, setNewVendor] = useState({
    name: "",
    email: "",
    category: "",
  });

  useEffect(() => {
    loadVendors();
  }, []);
  const loadVendors = async () => {
    const res = await getVendors();
    setVendors(res.data);
  };

  const handleAdd = async () => {
    await addVendor(newVendor);
    setNewVendor({ name: "", email: "", category: "" });
    loadVendors();
  };

  return (
    <div className="vendor-management">
      <h2 className="text-2xl font-semibold mb-4">Vendors</h2>
      {!formOpen ? (
        <button
          onClick={() => setFormOpen((prev) => !prev)}
          className="add-vendors-btn"
        >
          Add Vendors
        </button>
      ) : (
        <div className="flex gap-2 mb-4 add-vendors-form">
          <input
            placeholder="Name"
            className="border p-2"
            value={newVendor.name}
            onChange={(e) =>
              setNewVendor({ ...newVendor, name: e.target.value })
            }
          />
          <input
            placeholder="Email"
            className="border p-2"
            value={newVendor.email}
            onChange={(e) =>
              setNewVendor({ ...newVendor, email: e.target.value })
            }
          />
          <input
            placeholder="Category"
            className="border p-2"
            value={newVendor.category}
            onChange={(e) =>
              setNewVendor({ ...newVendor, category: e.target.value })
            }
          />
          <div className="add-cancel-btns">
            {" "}
            <button
              onClick={handleAdd}
              className="bg-green-600 text-white px-3 py-2 rounded-lg"
            >
              Add
            </button>
            <button onClick={() => setFormOpen((prev) => !prev)}>Cancel</button>
          </div>
        </div>
      )}

      <table className="w-full border vendors">
        <thead className="bg-gray-100">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((v) => (
            <tr key={v._id}>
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
