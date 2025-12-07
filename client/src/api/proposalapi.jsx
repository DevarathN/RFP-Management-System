import axios from "axios";
const API_URL = "http://localhost:5000/api";

export const getProposalsByRfp = (rfpId) =>
  axios.get(`${API_URL}/proposals?rfp_id=${rfpId}`);

// (Optional) if you later add an AI comparison endpoint
export const compareProposals = (rfpId) =>
  axios.get(`${API_URL}/proposals/${rfpId}/compare`);
