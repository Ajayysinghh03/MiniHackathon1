
import axios from "axios";

// Store the access token in memory
let accessToken = null;

// ================= TOKEN MANAGEMENT =================

export const setAccessToken = (token) => {
  accessToken = token;
};

export const clearAccessToken = () => {
  accessToken = null;
};

// ================= AXIOS INSTANCE =================

const api = axios.create({

  baseURL: import.meta.env.VITE_API_BASE_URL,

  timeout: 15000,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },

});

// ================= REQUEST INTERCEPTOR =================

api.interceptors.request.use(

  (config) => {

    // Attach JWT token if available
    if (accessToken) {
      config.headers.Authorization =
        `Bearer ${accessToken}`;
    }

    return config;

  },

  (error) => {
    return Promise.reject(error);
  }

);

// ================= RESPONSE INTERCEPTOR =================

api.interceptors.response.use(

  (response) => {

    // Return actual successful backend response
    return response;

  },

  (error) => {

    // Forward actual backend errors
    // to the calling component
    return Promise.reject(error);

  }

);

export default api;
