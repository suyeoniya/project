/**
 * useAsync
 *
 * Generic hook that wraps an async API call and manages
 * loading / data / error states uniformly.
 *
 * Usage:
 *   const { data, loading, error, execute } = useAsync(submitContact)
 *   await execute({ name, email, message })
 */

"use client";

import { useState, useCallback } from "react";
import type { ApiResult } from "@/types/api";

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

type AsyncFn<TArgs extends unknown[], TData> = (
  ...args: TArgs
) => Promise<ApiResult<TData>>;

export function useAsync<TArgs extends unknown[], TData>(
  fn: AsyncFn<TArgs, TData>
) {
  const [state, setState] = useState<AsyncState<TData>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: TArgs) => {
      setState({ data: null, loading: true, error: null });
      try {
        const result = await fn(...args);
        if (result.status === "success") {
          setState({ data: result.data, loading: false, error: null });
        } else {
          setState({ data: null, loading: false, error: result.message });
        }
        return result;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "An unexpected error occurred";
        setState({ data: null, loading: false, error: message });
        return { status: "error" as const, message };
      }
    },
    [fn]
  );

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return { ...state, execute, reset };
}
