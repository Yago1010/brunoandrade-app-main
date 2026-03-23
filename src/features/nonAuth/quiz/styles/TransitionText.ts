import { Text, View } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const Container = styled(View)`
  align-items: center;
  justify-content: center;
  padding-horizontal: 20px;
  width: 100%;
`;

export const StyledText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 20px;
  font-weight: 400;
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.primary ?? "#faf7f3"};
  text-align: center;
  line-height: 28px;
`;

export const ColoredText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.palette?.secondary?.[400] ?? "#dcd9d4"};
`;
