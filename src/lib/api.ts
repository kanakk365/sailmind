import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/store/authStore";

const BASE_URL = "https://7q63tibeeb.execute-api.ap-south-1.amazonaws.com/dev";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - Add access token to every request
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const { accessToken } = useAuthStore.getState();
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Logout and redirect to login page
      useAuthStore.getState().logout();
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;

// API endpoints
export const authApi = {
  login: async (email: string, password: string) => {
    const response = await api.post("/admins/login", { email, password });
    return response.data;
  },
  register: async (
    email: string,
    password: string,
    first_name: string,
    last_name: string
  ) => {
    const response = await api.post("/admins/register", {
      email,
      password,
      first_name,
      last_name,
    });
    return response.data;
  },
};
