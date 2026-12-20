import { useCallback, useEffect, useState } from 'react';
import type { Run } from '@/entities/run/model/types';
import { fetchRunsApiMock } from './runsApi';

export function useRuns() {
  const [requestId, setRequestId] = useState(0);
  const [runs, setRuns] = useState<Run[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setRequestId((id) => id + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetchRunsApiMock()
      .then((data) => {
        if (cancelled) return;
        setRuns(data);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load runs. Please try again.',
        );
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [requestId]);

  return { runs, isLoading, error, reload };
}
