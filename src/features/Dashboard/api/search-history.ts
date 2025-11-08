import type {
  CreateSearchHistoryRequest,
  CreateSearchHistoryResponse,
  GetSearchHistoriesResponse,
  GetSearchHistoryResponse,
  DeleteAllSearchHistoriesResponse,
  DeleteSearchHistoryResponse,
} from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const getAuthHeaders = () => {
  const token = localStorage.getItem("accessToken");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const searchHistoryApi = {
  create: async (
    data: CreateSearchHistoryRequest
  ): Promise<CreateSearchHistoryResponse> => {
    const response = await fetch(`${API_BASE_URL}/search-history`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to create search history");
    }

    return response.json();
  },

  getAll: async (): Promise<GetSearchHistoriesResponse> => {
    const response = await fetch(`${API_BASE_URL}/search-history`, {
      method: "GET",
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to fetch search histories");
    }

    return response.json();
  },

  getById: async (id: number): Promise<GetSearchHistoryResponse> => {
    const response = await fetch(`${API_BASE_URL}/search-history/${id}`, {
      method: "GET",
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to fetch search history");
    }

    return response.json();
  },

  deleteAll: async (): Promise<DeleteAllSearchHistoriesResponse> => {
    const response = await fetch(`${API_BASE_URL}/search-history`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to delete search histories");
    }

    return response.json();
  },

  deleteById: async (id: number): Promise<DeleteSearchHistoryResponse> => {
    const response = await fetch(`${API_BASE_URL}/search-history/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to delete search history");
    }

    return response.json();
  },
};
