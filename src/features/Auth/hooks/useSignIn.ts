import { useMutation } from "@tanstack/react-query";
import { authApi } from "../api/auth";
import type { SignInRequest } from "../types";

export const useSignIn = () => {
  return useMutation({
    mutationFn: (data: SignInRequest) => authApi.signIn(data),
    onSuccess: (data) => {
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("user", JSON.stringify(data.user));
    },
  });
};
