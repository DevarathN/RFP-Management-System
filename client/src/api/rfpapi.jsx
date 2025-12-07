import axios from "axios";
const API_URL = "http://localhost:5000/api";

export const createRfp = (data) => axios.post(`${API_URL}/rfps`, data);
export const createRfpFromText = (rfp_text) =>
  axios.post(`${API_URL}/rfps/from-text`, { rfp_text });
export const getRfps = () => axios.get(`${API_URL}/rfps`);
export const sendRfp = (rfpId, vendors) =>
  axios.post(`${API_URL}/rfps/${rfpId}/send`, { vendors });
