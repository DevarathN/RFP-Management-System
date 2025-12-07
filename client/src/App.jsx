import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CreateRfp from "./pages/generateRfp";
import RfpList from "./pages/rfpList";
import RfpDetails from "./pages/rfpDetails";
import ProposalComparison from "./pages/proposalComparison";
import VendorManagement from "./pages/vendorManagement";
import "./App.css";
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/create" element={<CreateRfp />} />
          <Route path="/rfps" element={<RfpList />} />
          <Route path="/rfps/:id" element={<RfpDetails />} />
          <Route path="/rfps/:id/proposals" element={<ProposalComparison />} />
          <Route path="/vendors" element={<VendorManagement />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
