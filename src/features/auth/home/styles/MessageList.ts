import { ScrollView, View, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const MessageListContainer = styled(View)`
  flex: 1;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
`;

export const MessageScrollView = styled(ScrollView).attrs({
  contentContainerStyle: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    flexGrow: 1,
  },
})`
  flex: 1;
`;

export const MessageListContent = styled(View)`
  flex: 1;
  justify-content: flex-end;
`;

export const EmptyStateContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const EmptyStateText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base ?? "16px"};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  text-align: center;
`;
