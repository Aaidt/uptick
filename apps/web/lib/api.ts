const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

export const authApi = {
  login: async (username: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error("Login failed");
    }

    return response.json();
  },

  signup: async (username: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/user/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error("Signup failed");
    }

    return response.json();
  },
};

export const websitesApi = {
  create: async (url: string, token: string) => {
    const response = await fetch(`${API_BASE_URL}/websites`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      throw new Error("Failed to create website");
    }

    return response.json();
  },

  getAll: async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/websites`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch websites");
    }

    return response.json();
  },

  getStatus: async (websiteId: string, token: string) => {
    const response = await fetch(`${API_BASE_URL}/status/${websiteId}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch website status");
    }

    return response.json();
  },
};
