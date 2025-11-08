export interface SearchHistory {
  id: number;
  ipAddress: string;
  dateCreated: string;
}

export interface CreateSearchHistoryRequest {
  ipAddress: string;
}

export interface CreateSearchHistoryResponse {
  message: string;
  searchHistory: SearchHistory;
}

export interface GetSearchHistoriesResponse {
  message: string;
  count: number;
  searchHistories: SearchHistory[];
}

export interface GetSearchHistoryResponse {
  message: string;
  searchHistory: SearchHistory;
}

export interface DeleteAllSearchHistoriesResponse {
  message: string;
  deletedCount: number;
}

export interface DeleteSearchHistoryResponse {
  message: string;
}

export interface IPGeolocationData {
  ip: string;
  city: string;
  region: string;
  country: string;
  loc: string;
  org: string;
  postal: string;
  timezone: string;
}
