import type {
  SignUpRequest,
  SignUpResponse,
  SignInRequest,
  SignInResponse,
} from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const authApi = {
  signUp: async (data: SignUpRequest): Promise<SignUpResponse> => {
    const response = await fetch(`${API_BASE_URL}/users/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to sign up");
    }

    return response.json();
  },

  signIn: async (data: SignInRequest): Promise<SignInResponse> => {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to sign in");
    }

    return response.json();
  },
};
