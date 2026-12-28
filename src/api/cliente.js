import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 5000,
});

//! simulacion de backend
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

//! Manejo de errores
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response?.status;
    if (status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    if (!error.response) {
      console.error("sin conexion con la API");
    }
    return Promise.reject(error);
  },
);
