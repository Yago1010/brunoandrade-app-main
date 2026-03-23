import { useCallback, useState } from "react";

import type { IPreloadedImageState } from "../types";

interface IUsePreloadedImageProps {
  showFallback: boolean;
}

export const usePreloadedImage = ({
  showFallback,
}: IUsePreloadedImageProps) => {
  const [state, setState] = useState<IPreloadedImageState>({
    hasError: false,
  });

  const handleError = useCallback(() => {
    setState((prev) => ({ ...prev, hasError: true }));
  }, []);

  const shouldShowFallback = state.hasError && showFallback;

  return {
    hasError: state.hasError,
    shouldShowFallback,
    handleError,
  };
};
