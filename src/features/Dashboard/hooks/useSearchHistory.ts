import { useQuery } from "@tanstack/react-query";
import { searchHistoryApi } from "../api/search-history";

export const useSearchHistory = () => {
  return useQuery({
    queryKey: ["searchHistory"],
    queryFn: () => searchHistoryApi.getAll(),
  });
};
