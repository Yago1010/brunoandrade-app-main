import { View, Text, TouchableOpacity, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const Overlay = styled(TouchableOpacity)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

export const Container = styled(TouchableOpacity)`
  background-color: #202020;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  width: 90%;
  max-width: 400px;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const Header = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const Title = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: #faf7f3;
`;

export const CloseButton = styled(Pressable)`
  width: 32px;
  height: 32px;
  justify-content: center;
  align-items: center;
`;

export const Content = styled(View)``;

export const NotificationItem = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  border-bottom-width: 1px;
  border-bottom-color: #4a4742;
`;

export const NotificationInfo = styled(View)`
  flex: 1;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const NotificationTitle = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: #faf7f3;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const NotificationDescription = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #c8c5c0;
`;

export const InfoContainer = styled(View)`
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: #2a2a2a;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
`;

export const InfoText = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: #c8c5c0;
  line-height: 18px;
`;
