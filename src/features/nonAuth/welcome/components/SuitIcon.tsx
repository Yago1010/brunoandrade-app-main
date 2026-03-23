import React from "react";
import Svg, { Path, G, ClipPath, Defs, Rect, Filter, FeFlood, FeBlend, FeColorMatrix, FeOffset, FeGaussianBlur, FeComposite } from "react-native-svg";

export const SuitIcon: React.FC<{
  width?: number;
  height?: number;
}> = ({ width = 50, height = 50 }) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 50 50" fill="none">
      <Defs>
        <Filter id="filter0_i_13_1734" x="0" y="-4" width="50" height="54" filterUnits="userSpaceOnUse">
          <FeFlood floodOpacity="0" result="BackgroundImageFix" />
          <FeBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <FeColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <FeOffset dy="-4" />
          <FeGaussianBlur stdDeviation="2" />
          <FeComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <FeColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
          <FeBlend mode="normal" in2="shape" result="effect1_innerShadow_13_1734" />
        </Filter>
        <ClipPath id="clip0_13_1734">
          <Rect width="50" height="50" fill="white" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip0_13_1734)" filter="url(#filter0_i_13_1734)">
        <Path d="M23.5352 14.6484H26.4648V17.5781H23.5352V14.6484Z" fill="white" />
        <Path d="M23.5352 20.5078H26.4648V23.4375H23.5352V20.5078Z" fill="white" />
        <Path d="M23.5352 26.3672H26.4648V29.2969H23.5352V26.3672Z" fill="white" />
        <Path
          d="M33.6606 7.32422C33.6606 2.73262 31.5054 0.726855 31.1512 0L25 5.3791L18.8488 0C18.4637 0.790527 16.3394 2.67812 16.3394 7.32422C16.3394 11.9158 18.4946 13.9214 18.8488 14.6484L25 9.26934L31.1512 14.6484C31.5363 13.8579 33.6606 11.9701 33.6606 7.32422Z"
          fill="white"
        />
        <Path d="M0 11.7188L25 50L14.3255 11.7188H0Z" fill="white" />
        <Path d="M25 50L50 11.7188H35.6745L25 50Z" fill="white" />
      </G>
    </Svg>
  );
};

