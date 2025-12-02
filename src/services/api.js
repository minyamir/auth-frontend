import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api",
});

// Add token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// ---------------- AUTH CALLS ----------------
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const getProfile = () => API.get("/auth/profile");
export const forgotPasswordAPI = (data) => API.post("/auth/forgot-password", data);

// ✅ Use API instance with baseURL
export const resetPasswordAPI = (token, password) =>
  API.post(`/auth/reset-password/${token}`, { password });

export default API;
