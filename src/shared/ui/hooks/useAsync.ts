import { useCallback, useEffect, useRef, useState } from 'react';

export function useAsync<T>(fn: (signal: AbortSignal) => Promise<T>, deps: any[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setErr] = useState<unknown>(null);
  const abortRef = useRef<AbortController | null>(null);
// abortRef: holds the current AbortController so the in-flight request can be cancelled.
  const run = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setErr(null);
    try {
      const res = await fn(controller.signal);
      if (!controller.signal.aborted) setData(res);
    } catch (e) {
      if (!controller.signal.aborted) setErr(e);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, deps);

  useEffect(() => {
    run();
    return () => abortRef.current?.abort();
  }, [run]);

  return { data, loading, error, reload: run };
}
