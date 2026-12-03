const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export interface Guest {
  _id: string;
  name: string;
  slug: string;
  invitationUrl: string;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

const request = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Có lỗi xảy ra");
  }

  return result;
};

export const guestService = {
  getAll: async (search = "") => {
    const params = new URLSearchParams();

    if (search.trim()) {
      params.set("search", search.trim());
    }

    const query = params.toString();

    return request<Guest[]>(`/guests${query ? `?${query}` : ""}`);
  },

  create: async (name: string) => {
    return request<Guest>("/guests", {
      method: "POST",
      body: JSON.stringify({ name }),
    });
  },

  update: async (id: string, name: string) => {
    return request<Guest>(`/guests/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name }),
    });
  },

  delete: async (id: string) => {
    return request<null>(`/guests/${id}`, {
      method: "DELETE",
    });
  },
  getBySlug: async (slug: string) =>
    request<Guest>(`/guests/slug/${encodeURIComponent(slug)}`),
};
