import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/api",
});

// 🔐 Attach token safely
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token && token !== "null" && token !== "undefined") {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🧠 Handle common errors globally (optional but useful)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      console.log("Unauthorized - token expired or invalid");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("authChanged"));
    }

    return Promise.reject(err);
  }
);

export default api;