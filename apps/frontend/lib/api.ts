import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("auth_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export interface AuthResponse {
  success: string;
  id?: string;
  token?: string;
  message?: string;
}

export interface Website {
  id: string;
  url: string;
  created_at: string;
  user_id: string;
  status: WebsiteStatus[];
}

export interface WebsiteStatus {
  id: string;
  response_time_ms: number;
  status: "UP" | "DOWN";
  created_at: string;
  region_id: string;
  website_id: string;
}

export interface Region {
  id: string;
  name: string;
}

export interface WebsiteWithStatus extends Website {
  status: WebsiteStatus[];
}

export interface ApiError {
  message: string;
  status?: number;
}

// Auth API calls
export const authApi = {
  signup: async (username: string, password: string): Promise<AuthResponse> => {
    const response = await apiClient.post("/user/signup", {
      username,
      password,
    });
    return response.data;
  },

  login: async (username: string, password: string): Promise<AuthResponse> => {
    const response = await apiClient.post("/user/login", {
      username,
      password,
    });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("auth_token");
    window.location.href = "/login";
  },

  getToken: () => localStorage.getItem("auth_token"),

  setToken: (token: string) => localStorage.setItem("auth_token", token),

  isAuthenticated: () => !!localStorage.getItem("auth_token"),
};

// Website API calls
export const websiteApi = {
  getWebsites: async (): Promise<{ success: string; websites: Website[] }> => {
    const response = await apiClient.get("/websites");
    return response.data;
  },

  addWebsite: async (url: string): Promise<{ success: string; id: string }> => {
    const response = await apiClient.post("/websites", { url });
    return response.data;
  },

  getWebsiteStatus: async (
    websiteId: string,
  ): Promise<{ success: string; website: WebsiteWithStatus }> => {
    const response = await apiClient.get(`/status/${websiteId}`);
    return response.data;
  },
};
