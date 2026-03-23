import React from "react";
import { SvgXml } from "react-native-svg";

const HOME_SVG = `<svg width="587" height="272" viewBox="0 0 587 272" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_i_302_253)">
<path fill-rule="evenodd" clip-rule="evenodd" d="M298.593 135.207C295.585 138.626 290.158 138.632 287.143 135.221L169.864 2.55442C168.431 0.932669 166.343 0 164.145 0H7.56153C1.089 0 -2.38053 7.41624 1.86598 12.1744L73.5791 92.5288C76.5974 95.9109 81.9937 95.8979 84.9949 92.5011L103.012 72.1077C106.025 68.6976 111.448 68.7001 114.457 72.1131L287.14 267.947C290.156 271.365 295.59 271.36 298.6 267.937L470.664 72.1337C473.67 68.7119 479.102 68.7048 482.117 72.119L500.146 92.5239C503.139 95.9128 508.52 95.9354 511.543 92.5714L583.792 12.1941C588.064 7.44128 584.598 0 578.112 0H420.986C418.782 0 416.687 0.938265 415.255 2.56842L298.593 135.207ZM214.901 12.1941C210.629 7.44128 214.094 0 220.579 0H364.62C371.091 0 374.56 7.41624 370.314 12.1744L298.552 92.5839C295.551 95.9469 290.192 95.9562 287.177 92.6035L214.901 12.1941Z" fill="#D9D9D9"/>
</g>
<defs>
<filter id="filter0_i_302_253" x="0" y="-4" width="587" height="276" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_302_253"/>
</filter>
</defs>
</svg>`;

export const HomeIcon: React.FC<{
  width?: number;
  height?: number;
  opacity?: number;
}> = ({ width = 64, height, opacity = 1 }) => {
  const aspectRatio = 587 / 272;

  let finalWidth = width;
  let finalHeight = height;

  if (height === undefined) {
    finalHeight = width / aspectRatio;
  } else if (width === undefined) {
    finalWidth = height * aspectRatio;
  } else {
    finalWidth = width;
    finalHeight = height;
  }

  return (
    <SvgXml
      xml={HOME_SVG}
      width={finalWidth}
      height={finalHeight}
      opacity={opacity}
    />
  );
};
