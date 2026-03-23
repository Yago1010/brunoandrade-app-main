import type { ImageProps } from "react-native";

export interface IPreloadedImageProps extends Omit<ImageProps, "source"> {
  asset: number;
  fallbackText?: string;
  showFallback?: boolean;
}

export interface ISplashScreenProps {
  onReady: () => void;
}

export interface IPreloadResult {
  success: boolean;
  loaded: number;
  total: number;
  errors: string[];
}

export interface IAssetPreloadState {
  isLoading: boolean;
  isPreloaded: boolean;
  progress: number;
  result: IPreloadResult | null;
}

export interface IAssetPreloadResult {
  isLoading: boolean;
  isPreloaded: boolean;
  progress: number;
  result: IPreloadResult | null;
  retryPreload: () => void;
}
