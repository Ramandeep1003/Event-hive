import axios from "axios";

// One configured axios instance for the whole app.
// baseURL points at your backend so we don't repeat the URL everywhere.
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// INTERCEPTOR: before every request, attach the JWT (if we have one).
// This means we never manually add the Authorization header on each call.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;