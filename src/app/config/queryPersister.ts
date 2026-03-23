import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import { Query } from "@tanstack/react-query";
import { Persister } from "@tanstack/react-query-persist-client";

import { storage } from "./mmkv";

const QUERY_CACHE_KEY = "react-query-cache";

const mmkvStorage = {
  getItem: (key: string): string | null => {
    return storage.getString(key) || null;
  },
  setItem: (key: string, value: string): void => {
    storage.set(key, value);
  },
  removeItem: (key: string): void => {
    storage.delete(key);
  },
};

export const queryPersister: Persister = createSyncStoragePersister({
  storage: mmkvStorage,
  key: QUERY_CACHE_KEY,
  serialize: JSON.stringify,
  deserialize: JSON.parse,
});

export const shouldDehydrateQuery = (query: Query): boolean => {
  const queryKey = query.queryKey;

  if (!Array.isArray(queryKey) || queryKey.length === 0) {
    return false;
  }

  const isAnalysisQuery = queryKey[0] === "analysis";
  const isSuccessful = query.state.status === "success";
  const hasData = query.state.data !== undefined;

  return isAnalysisQuery && isSuccessful && hasData;
};

export const persistOptions = {
  persister: queryPersister,
  maxAge: 24 * 60 * 60 * 1000,
  dehydrateOptions: {
    shouldDehydrateQuery,
  },
};
