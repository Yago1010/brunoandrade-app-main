import { Text, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../ui/types/designTokens";

export const StyledDropdown = styled(Dropdown)<{ isFocus: boolean }>`
  height: 32px;
  width: 70px;
  border-color: transparent;
  border-width: 0;
  border-radius: 9999px;
  padding-horizontal: 8px;
  padding-vertical: 6px;
  background-color: #202020;
  min-height: 32px;
  font-size: 7px;
`;

export const PlaceholderText = styled(Text)`
  font-size: 11px;
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
`;

export const SelectedText = styled(Text)`
  font-size: 9px;
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
  font-weight: 600;
  text-transform: uppercase;
`;

export const ItemContainer = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
`;

export const ItemFlag = styled(Text)`
  font-size: 16px;
  margin-right: 4px;
`;

export const ItemLabel = styled(Text)`
  font-size: 12px;
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  font-weight: 600;
`;

export const SelectedFlag = styled(Text)`
  font-size: 14px;
  margin-right: 3px;
`;

export const Chevron = styled(Text)<{ isFocus: boolean }>`
  font-size: 8px;
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.white};
  margin-left: -2px;
`;
