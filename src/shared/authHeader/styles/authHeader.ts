import { Pressable, Text, View } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../ui/types/designTokens";

export const HeaderContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.md};
`;

export const MenuButton = styled(Pressable)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.sm};
`;

export const BrainIconContainer = styled(View)`
  align-items: center;
  justify-content: center;
`;

export const EmptyView = styled(View)`
  width: 40px;
`;

export const MenuFullScreenContainer = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  z-index: 1000;
`;

export const MenuHeader = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.md};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.xl};
`;

export const MenuBrainIconContainer = styled(View)`
  align-items: center;
  justify-content: center;
`;

export const MenuTitle = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.weights?.semiBold};
  text-align: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.spacing?.lg};
  flex: 1;
`;

export const MenuEmptyView = styled(View)`
  width: 40px;
`;

export const MenuContent = styled(View)`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme?.spacing?.lg};
`;

export const MenuText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme?.typography?.sizes?.xl};
  text-align: center;
  text-transform: capitalize;
`;
