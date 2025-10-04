import axios from "axios";

// Centralized axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://43.251.72.119:2589/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Attach token from localStorage if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;


