import axios from "axios";

export const todoApi = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

//! simulacion de backend
todoApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

//! Manejo de errores
todoApi.interceptors.response.use(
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
