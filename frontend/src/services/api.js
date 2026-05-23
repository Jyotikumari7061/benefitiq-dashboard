import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api/v1",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("biq_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global error handling
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("biq_token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;

// ─── Typed endpoint helpers ────────────────────────────────────────────────

export const overviewApi = {
  get: () => api.get("/overview"),
};

export const partnersApi = {
  list: (params) => api.get("/partners", { params }),
};

export const segmentsApi = {
  list: () => api.get("/segments"),
};

export const merchantsApi = {
  list: () => api.get("/merchants"),
};

export const negotiateApi = {
  simulate: (body) => api.post("/negotiate/simulate", body),
};

export const recommendationsApi = {
  list: () => api.get("/recommendations"),
};
