import { Link } from "react-router-dom";
import "./Navbar.css";
export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex gap-6">
      <Link to="/create">Create RFP</Link>
      <Link to="/rfps" className="hover:text-blue-300">
        All RFPs
      </Link>
      <Link to="/vendors" className="hover:text-blue-300">
        Vendors
      </Link>
    </nav>
  );
}
