import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styled from "styled-components";

import type { DesignSystemTokens } from "../types/designTokens";

export const StyledSafeAreaView = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
`;

export const StyledScrollView = styled(ScrollView)`
  flex: 1;
`;

export const StyledContainer = styled(View)`
  flex: 1;
`;
