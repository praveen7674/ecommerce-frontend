import { QueryClient } from '@tanstack/react-query';
import { DEFAULT_GC_TIME, DEFAULT_RETRY, DEFAULT_STALE_TIME } from '@/config/query-config';

function retryStrategy(failureCount, error) {
  if (error?.status === 401 || error?.status === 403 || error?.status === 404) {
    return false;
  }
  return failureCount < DEFAULT_RETRY;
}

export function getQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_STALE_TIME,
        gcTime: DEFAULT_GC_TIME,
        retry: retryStrategy,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: 1,
      },
    },
  });
}
