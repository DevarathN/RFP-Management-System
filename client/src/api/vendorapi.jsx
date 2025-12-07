import axios from "axios";
const API_URL = "http://localhost:5000/api";

export const getVendors = () => axios.get(`${API_URL}/vendors`);
export const addVendor = (data) => axios.post(`${API_URL}/vendors`, data);
