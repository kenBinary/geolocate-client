import { useState } from "react";
import { DashboardHeader, IPSearch, SearchHistoryList } from "../features/Dashboard/components";

export function DashBoardPage() {
  const [selectedIP, setSelectedIP] = useState<string>("");

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content - IP Search */}
          <div className="lg:col-span-2">
            <IPSearch
              key={selectedIP}
              initialIP={selectedIP}
              onSearchSuccess={() => {
                // Could add additional logic here if needed
              }}
            />
          </div>

          {/* Sidebar - Search History */}
          <div className="lg:col-span-1">
            <SearchHistoryList
              onSelectIP={(ip) => {
                setSelectedIP(ip);
              }}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
