import { View, Text } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const MessageBubbleContainer = styled(View)<{ $isUser: boolean }>`
  align-self: ${({ $isUser }) => ($isUser ? "flex-end" : "flex-start")};
  max-width: 80%;
  margin-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const BubbleContent = styled(View)<{ $isUser: boolean }>`
  background-color: ${({
    $isUser,
    theme,
  }: {
    $isUser: boolean;
    theme: DesignSystemTokens;
  }) =>
    $isUser
      ? (theme.colors.palette?.primary?.[100] ?? "#e6e3de")
      : (theme.colors.palette?.neutral?.gray?.[100] ?? "#F2F4F7")};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  border-top-left-radius: ${({
    $isUser,
    theme,
  }: {
    $isUser: boolean;
    theme: DesignSystemTokens;
  }) => ($isUser ? theme.borderRadius.lg : "4px")};
  border-top-right-radius: ${({
    $isUser,
    theme,
  }: {
    $isUser: boolean;
    theme: DesignSystemTokens;
  }) => ($isUser ? "4px" : theme.borderRadius.lg)};
`;

export const MessageText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  line-height: 22px;
`;

export const MessageTime = styled(Text)<{ $isUser: boolean }>`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xs};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
  text-align: ${({ $isUser }) => ($isUser ? "right" : "left")};
`;

export const AudioBubble = styled(View)<{ $isUser: boolean }>`
  background-color: ${({
    $isUser,
    theme,
  }: {
    $isUser: boolean;
    theme: DesignSystemTokens;
  }) =>
    $isUser
      ? (theme.colors.palette?.primary?.[100] ?? "#e6e3de")
      : (theme.colors.palette?.neutral?.gray?.[100] ?? "#F2F4F7")};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  border-top-left-radius: ${({
    $isUser,
    theme,
  }: {
    $isUser: boolean;
    theme: DesignSystemTokens;
  }) => ($isUser ? theme.borderRadius.lg : "4px")};
  border-top-right-radius: ${({
    $isUser,
    theme,
  }: {
    $isUser: boolean;
    theme: DesignSystemTokens;
  }) => ($isUser ? "4px" : theme.borderRadius.lg)};
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const AudioDuration = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
`;

export const TypingIndicator = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.palette?.neutral?.gray?.[100] ?? "#F2F4F7"};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  border-top-left-radius: 4px;
  align-self: flex-start;
  max-width: 80px;
`;

export const TypingDot = styled(View)`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.tertiary};
`;
