import { useState, useEffect, useCallback } from "react";

/**
 * Generic data-fetching hook.
 *
 * @param {Function} fetchFn  — async function returning an axios response
 * @param {Array}    deps     — dependency array (re-fetches when changed)
 *
 * Usage:
 *   const { data, loading, error, refetch } = useApi(() => partnersApi.list(), []);
 */
export function useApi(fetchFn, deps = []) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchFn();
      setData(res.data);
    } catch (err) {
      setError(err?.response?.data?.detail || err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { execute(); }, [execute]);

  return { data, loading, error, refetch: execute };
}
