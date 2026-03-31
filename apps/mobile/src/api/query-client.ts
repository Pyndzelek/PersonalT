import { QueryClient } from "@tanstack/react-query";

//THIS IS ALL COMENTED FOR THE  FUTURE AS EXXPO GO DOES NOT SUPPORT REACT QUERY PERSISTENCE

// import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
// import { removeOldestQuery } from "@tanstack/react-query-persist-client";
// import { queryCacheStorage } from "./query-storage";

// const clientStorage = {
//   setItem: (key: string, value: string) => {
//     queryCacheStorage.set(key, value);
//   },
//   getItem: (key: string) => {
//     const value = queryCacheStorage.getString(key);
//     return value === undefined ? null : value;
//   },
//   removeItem: (key: string) => {
//     queryCacheStorage.remove(key);
//   },
// };

// export const queryPersister = createSyncStoragePersister({
//   storage: clientStorage,
//   retry: removeOldestQuery,
// });

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 60 * 24 * 7, // Keep offline data for 7 days
      staleTime: 1000 * 60 * 10, // Consider data fresh for 10 minutes
    },
  },
});
