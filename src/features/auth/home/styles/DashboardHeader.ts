import { View, Text, Pressable } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const HeaderContainer = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.md};
`;

export const UserInfoContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  flex: 1;
`;

export const AvatarContainer = styled(View)`
  width: 48px;
  height: 48px;
  border-radius: 24px;
  background-color: #4a4742;
  align-items: center;
  justify-content: center;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.md};
`;

export const UserDetailsContainer = styled(View)`
  flex: 1;
`;

export const DateText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.sm};
  color: #c8c5c0;
  margin-bottom: 2px;
`;

export const UserName = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.fontFamily?.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.semiBold};
  color: #faf7f3;
`;

export const NotificationButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.xs};
`;
