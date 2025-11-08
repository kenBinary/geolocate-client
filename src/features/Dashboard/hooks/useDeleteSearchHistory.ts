import { useMutation, useQueryClient } from "@tanstack/react-query";
import { searchHistoryApi } from "../api/search-history";

export const useDeleteSearchHistory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => searchHistoryApi.deleteById(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["searchHistory"] });
    },
  });
};
