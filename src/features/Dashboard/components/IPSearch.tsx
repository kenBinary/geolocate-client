import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { useIPLookup } from "../hooks/useIPLookup";
import { useCreateSearchHistory } from "../hooks/useCreateSearchHistory";
import type { IPGeolocationData } from "../types";

interface IPSearchProps {
  onSearchSuccess?: (data: IPGeolocationData) => void;
  initialIP?: string;
}

export function IPSearch({ onSearchSuccess, initialIP }: IPSearchProps) {
  const [ipAddress, setIpAddress] = useState(initialIP || "");
  const ipLookup = useIPLookup();
  const createHistory = useCreateSearchHistory();

  useEffect(() => {
    if (initialIP && initialIP.trim()) {
      setIpAddress(initialIP);
      ipLookup.mutate(initialIP.trim(), {
        onSuccess: (data) => {
          createHistory.mutate({ ipAddress: initialIP.trim() });
          onSearchSuccess?.(data);
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialIP]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!ipAddress.trim()) return;

    ipLookup.mutate(ipAddress.trim(), {
      onSuccess: (data) => {
        createHistory.mutate({ ipAddress: ipAddress.trim() });

        onSearchSuccess?.(data);
      },
    });
  };

  const handleSearchCurrentIP = () => {
    ipLookup.mutate(undefined, {
      onSuccess: (data) => {
        setIpAddress(data.ip);
        createHistory.mutate({ ipAddress: data.ip });

        onSearchSuccess?.(data);
      },
    });
  };

  const handleClear = () => {
    setIpAddress("");
    ipLookup.reset();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">
        Search IP Address
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={ipAddress}
            onChange={(e) => setIpAddress(e.target.value)}
            placeholder="180.194.157.54"
            className="w-full px-4 py-3 pr-32 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
            <button
              type="submit"
              disabled={ipLookup.isPending || !ipAddress.trim()}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Search
            </button>
            {ipAddress && (
              <button
                type="button"
                onClick={handleClear}
                className="px-3 py-2 text-slate-400 hover:text-slate-600 transition-colors text-sm"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleSearchCurrentIP}
            disabled={ipLookup.isPending}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Search My IP
          </button>
        </div>

        {ipLookup.isError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">
              {ipLookup.error instanceof Error
                ? ipLookup.error.message
                : "Failed to fetch IP information"}
            </p>
          </div>
        )}
      </form>

      {ipLookup.isPending && (
        <div className="mt-6 flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-800"></div>
        </div>
      )}

      {ipLookup.data && (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem label="IP Address" value={ipLookup.data.ip} />
            <InfoItem label="Country" value={ipLookup.data.country} />
            <InfoItem label="Region" value={ipLookup.data.region} />
            <InfoItem label="City" value={ipLookup.data.city} />
            <InfoItem
              label="Postal Code"
              value={ipLookup.data.postal || "N/A"}
            />
            <InfoItem label="Timezone" value={ipLookup.data.timezone} />
            <InfoItem label="Organization" value={ipLookup.data.org} />
            <InfoItem label="Coordinates" value={ipLookup.data.loc} />
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-slate-200 rounded-lg p-3">
      <div className="text-xs font-medium text-slate-500 mb-1">{label}</div>
      <div className="text-sm font-medium text-slate-900">{value}</div>
    </div>
  );
}
