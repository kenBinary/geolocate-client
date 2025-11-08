import { useSearchHistory } from "../hooks/useSearchHistory";
import { useDeleteSearchHistory } from "../hooks/useDeleteSearchHistory";
import { useDeleteAllSearchHistory } from "../hooks/useDeleteAllSearchHistory";
import type { SearchHistory } from "../types";

interface SearchHistoryListProps {
  onSelectIP?: (ipAddress: string) => void;
}

export function SearchHistoryList({ onSelectIP }: SearchHistoryListProps) {
  const { data, isLoading, isError } = useSearchHistory();
  const deleteHistory = useDeleteSearchHistory();
  const deleteAllHistory = useDeleteAllSearchHistory();

  const handleDelete = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteHistory.mutate(id);
  };

  const handleDeleteAll = () => {
    if (window.confirm("Are you sure you want to delete all search history?")) {
      deleteAllHistory.mutate();
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Search History
        </h2>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-800"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Search History
        </h2>
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">Failed to load search history</p>
        </div>
      </div>
    );
  }

  const histories = data?.searchHistories || [];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Search History</h2>
        {histories.length > 0 && (
          <button
            onClick={handleDeleteAll}
            disabled={deleteAllHistory.isPending}
            className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
          >
            Clear All
          </button>
        )}
      </div>

      {histories.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500">No search history yet</p>
        </div>
      ) : (
        <div className="space-y-2">
          {histories.map((history: SearchHistory) => (
            <div
              key={history.id}
              onClick={() => onSelectIP?.(history.ipAddress)}
              className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group"
            >
              <div className="flex-1">
                <div className="font-medium text-slate-900">
                  {history.ipAddress}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {formatDate(history.dateCreated)}
                </div>
              </div>
              <button
                onClick={(e) => handleDelete(history.id, e)}
                disabled={deleteHistory.isPending}
                className="px-3 py-1 text-sm text-slate-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
