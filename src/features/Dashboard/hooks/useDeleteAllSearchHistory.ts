import { useMutation, useQueryClient } from "@tanstack/react-query";
import { searchHistoryApi } from "../api/search-history";

export const useDeleteAllSearchHistory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => searchHistoryApi.deleteAll(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["searchHistory"] });
    },
  });
};
