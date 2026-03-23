import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../types/designTokens";

export const ErrorContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: ${({ theme }: { theme?: DesignSystemTokens }) =>
    theme?.colors?.white};
`;

export const ErrorTitle = styled(Text)`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
  color: ${({ theme }: { theme?: DesignSystemTokens }) => theme?.colors?.black};
  text-align: center;
`;

export const ErrorMessage = styled(Text)`
  font-size: 16px;
  margin-bottom: 24px;
  color: ${({ theme }: { theme?: DesignSystemTokens }) => theme?.colors?.black};
  text-align: center;
  line-height: 24px;
`;

export const RetryButton = styled(Pressable)`
  background-color: ${({ theme }: { theme?: DesignSystemTokens }) =>
    theme?.colors?.primary};
  padding: 10px 20px;
  border-radius: 5px;
`;

export const RetryButtonText = styled(Text)`
  color: ${({ theme }: { theme?: DesignSystemTokens }) => theme?.colors?.white};
  font-weight: bold;
`;
