import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://swynex-complete-deployed-application-55tc.onrender.com/api"
});

export const getAllProducts = async () => {
  const response = await API.get("/products");
  return response.data;
};