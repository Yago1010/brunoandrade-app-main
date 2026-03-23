import React from "react";
import Svg, { Path, G, ClipPath, Defs, Rect } from "react-native-svg";

export const UserIcon: React.FC<{
  width?: number;
  height?: number;
  opacity?: number;
}> = ({ width = 38, height = 38, opacity = 1 }) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 215 215" fill="none" opacity={opacity}>
      <G clipPath="url(#clip0_2034_763)">
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M107.5 0C166.773 0 215 48.2272 215 107.5C215 166.773 166.773 215 107.5 215C48.2272 215 0 166.773 0 107.5C0 48.2272 48.2272 0 107.5 0ZM174.586 161.251C158.811 180.9 134.599 193.5 107.5 193.5C80.4009 193.5 56.1877 180.899 40.4126 161.249C56.1878 141.6 80.4003 129 107.499 129C134.598 129 158.811 141.601 174.586 161.251ZM107.5 107.5C125.312 107.5 139.75 93.0611 139.75 75.25C139.75 57.4389 125.312 43 107.5 43C89.6889 43 75.25 57.4389 75.25 75.25C75.25 93.0611 89.6889 107.5 107.5 107.5Z"
          fill="white"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_2034_763">
          <Rect width="215" height="215" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

