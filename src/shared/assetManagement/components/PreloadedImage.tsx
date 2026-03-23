import React from "react";
import { Image } from "react-native";

import { usePreloadedImage } from "../hooks";
import * as S from "../styles";
import type { IPreloadedImageProps } from "../types";

export const PreloadedImage: React.FC<IPreloadedImageProps> = ({
  asset,
  fallbackText = "Image",
  showFallback = true,
  style,
  ...props
}) => {
  const { shouldShowFallback, handleError } = usePreloadedImage({
    showFallback,
  });

  if (shouldShowFallback) {
    return (
      <S.PreloadedImageFallbackContainer style={style}>
        <S.PreloadedImageFallbackText>
          {fallbackText}
        </S.PreloadedImageFallbackText>
      </S.PreloadedImageFallbackContainer>
    );
  }

  return (
    <Image source={asset} onError={handleError} style={style} {...props} />
  );
};
