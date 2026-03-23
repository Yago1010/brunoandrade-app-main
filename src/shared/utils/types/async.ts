export interface IAsyncState<T = unknown, E = string> {
  data: T | null;
  isLoading: boolean;
  isRefreshing: boolean;
  error: E | null;
  isSuccess: boolean;
}

export interface IAsyncAction<T = unknown, E = string>
  extends IAsyncState<T, E> {
  setLoading: (isLoading: boolean) => void;
  setRefreshing: (isRefreshing: boolean) => void;
  setData: (data: T) => void;
  setError: (error: E) => void;
  reset: () => void;
  execute: (
    asyncFunction: () => Promise<T>,
    useRefreshing?: boolean
  ) => Promise<T>;
}
