import { useCallback, useEffect, useState } from 'react';

import { type DashboardResult } from '@/services/dashboard';

export function useDashboardData<T>(
  fetcher: () => Promise<DashboardResult<T>>
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const res = await fetcher();
        if (res.ok) {
          setData(res.data);
        } else {
          setError(res.message);
        }
      } catch {
        setError('Tidak dapat terhubung. Periksa koneksi internet Anda.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [fetcher]
  );

  useEffect(() => {
    load(false);
  }, [load]);

  const refresh = useCallback(() => {
    load(true);
  }, [load]);

  const retry = useCallback(() => {
    load(false);
  }, [load]);

  return { data, loading, refreshing, error, refresh, retry };
}
