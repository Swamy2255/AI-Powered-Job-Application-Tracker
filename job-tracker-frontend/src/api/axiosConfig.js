import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
});

// PUBLIC ENDPOINTS THAT MUST NOT RECEIVE TOKEN
const PUBLIC_ENDPOINTS = [
  "register",
  "login",
  "token",
  "mock",      // your mock job APIs
];

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");

  // DO NOT attach token for public APIs
  const isPublic = PUBLIC_ENDPOINTS.some((endpoint) =>
    config.url.includes(endpoint)
  );

  if (!isPublic && token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
