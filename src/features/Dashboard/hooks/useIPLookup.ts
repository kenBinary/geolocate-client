import { useMutation } from "@tanstack/react-query";
import { geolocationApi } from "../api/geolocation";

export const useIPLookup = () => {
  return useMutation({
    mutationFn: (ipAddress?: string) => geolocationApi.lookup(ipAddress),
  });
};
