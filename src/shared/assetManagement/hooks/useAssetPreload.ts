import { Asset } from "expo-asset";
import * as Font from "expo-font";
import { useState, useCallback, useEffect } from "react";

import { ASSETS } from "../../../app/constants/assets";
import type { IAssetPreloadState, IPreloadResult } from "../types/assetPreload";

const PRELOAD_ASSETS = [
  ASSETS.images.favicon,
  ASSETS.tabIcons.games,
  ASSETS.tabIcons.main,
  ASSETS.tabIcons.user,
  ASSETS.home.background,
  ASSETS.home.paint,
].filter(Boolean);

export const useAssetPreload = () => {
  const [state, setState] = useState<IAssetPreloadState>({
    isLoading: true,
    isPreloaded: false,
    progress: 0,
    result: null,
  });

  const preloadAssets = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true }));

    const result: IPreloadResult = {
      success: true,
      loaded: 0,
      total: PRELOAD_ASSETS.length + 1,
      errors: [],
    };

    const assetPromises = PRELOAD_ASSETS.map(async (asset) => {
      try {
        if (!asset) {
          return;
        }
        if (typeof asset !== "number" && typeof asset !== "object") {
          return;
        }
        await Asset.fromModule(asset).downloadAsync();
        result.loaded++;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error";
        result.errors.push(errorMessage);
      }
    });

    const fontPromise = Font.loadAsync({
      "Gebuk-Regular": ASSETS.fonts.gebukRegular,
    })
      .then(() => {
        result.loaded++;
      })
      .catch((error) => {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error";
        result.errors.push(`Font loading error: ${errorMessage}`);
        result.success = false;
      });

    await Promise.allSettled([...assetPromises, fontPromise]);

    setState({
      isLoading: false,
      isPreloaded: result.success,
      progress: result.total > 0 ? (result.loaded / result.total) * 100 : 100,
      result,
    });
  }, []);

  useEffect(() => {
    preloadAssets();
  }, [preloadAssets]);

  const retryPreload = useCallback(() => {
    preloadAssets();
  }, [preloadAssets]);

  return {
    ...state,
    retryPreload,
  };
};
