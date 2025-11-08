import type { IPGeolocationData } from "../types";

export const geolocationApi = {
  lookup: async (ipAddress?: string): Promise<IPGeolocationData> => {
    const url = ipAddress
      ? `https://ipinfo.io/${ipAddress}/geo`
      : `https://ipinfo.io/geo`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch IP information");
    }

    const data = await response.json();

    return {
      ip: data.ip || "",
      city: data.city || "",
      region: data.region || "",
      country: data.country || "",
      loc: data.loc || "",
      org: data.org || "",
      postal: data.postal || "",
      timezone: data.timezone || "",
    };
  },
};
