"use client";

import { useEffect, useRef, useState } from "react";

interface UseRealTimeUpdatesOptions {
  fetchFn: () => Promise<any>;
  interval?: number;
  enabled?: boolean;
}

export function useRealTimeUpdates<T = any>({
  fetchFn,
  interval = 30000, // 30 seconds default
  enabled = true,
}: UseRealTimeUpdatesOptions) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchData = async () => {
    if (!enabled) return;

    try {
      setLoading(true);
      setError(null);
      const result = await fetchFn();
      setData(result);
      setLastUpdated(new Date());
    } catch (err: any) {
      setError(err.message || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const startPolling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    if (enabled) {
      // Fetch immediately
      fetchData();

      // Set up interval
      intervalRef.current = setInterval(fetchData, interval);
    }
  };

  const stopPolling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    startPolling();

    return () => {
      stopPolling();
    };
  }, [enabled, interval]);

  // Manual refresh
  const refresh = () => {
    fetchData();
  };

  return {
    data,
    loading,
    error,
    lastUpdated,
    refresh,
    startPolling,
    stopPolling,
  };
}
