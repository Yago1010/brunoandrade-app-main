import { useCallback, useState } from "react";

import type { IAsyncState, IAsyncAction } from "../types/async";

export const useAsyncState = <T = unknown, E = string>(
  initialData?: T
): IAsyncAction<T, E> => {
  const [state, setState] = useState<IAsyncState<T, E>>({
    data: initialData || null,
    isLoading: false,
    isRefreshing: false,
    error: null,
    isSuccess: false,
  });

  const setLoading = useCallback((isLoading: boolean) => {
    setState((prev) => ({ ...prev, isLoading, error: null }));
  }, []);

  const setRefreshing = useCallback((isRefreshing: boolean) => {
    setState((prev) => ({ ...prev, isRefreshing, error: null }));
  }, []);

  const setData = useCallback((data: T) => {
    setState((prev) => ({
      ...prev,
      data,
      isLoading: false,
      isRefreshing: false,
      error: null,
      isSuccess: true,
    }));
  }, []);

  const setError = useCallback((error: E) => {
    setState((prev) => ({
      ...prev,
      error,
      isLoading: false,
      isRefreshing: false,
      isSuccess: false,
    }));
  }, []);

  const reset = useCallback(() => {
    setState({
      data: initialData || null,
      isLoading: false,
      isRefreshing: false,
      error: null,
      isSuccess: false,
    });
  }, [initialData]);

  const execute = useCallback(
    async (asyncFunction: () => Promise<T>, useRefreshing = false) => {
      if (useRefreshing) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const result = await asyncFunction();
        setData(result);
        return result;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : String(error);
        setError(errorMessage as E);
        throw error;
      }
    },
    [setLoading, setRefreshing, setData, setError]
  );

  return {
    ...state,
    setLoading,
    setRefreshing,
    setData,
    setError,
    reset,
    execute,
  };
};
