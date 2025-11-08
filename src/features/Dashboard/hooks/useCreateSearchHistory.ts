import { useMutation, useQueryClient } from "@tanstack/react-query";
import { searchHistoryApi } from "../api/search-history";
import type { CreateSearchHistoryRequest } from "../types";

export const useCreateSearchHistory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSearchHistoryRequest) =>
      searchHistoryApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["searchHistory"] });
    },
  });
};
