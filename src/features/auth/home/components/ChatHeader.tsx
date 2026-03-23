import { List, DotsThreeVertical } from "phosphor-react-native";
import React from "react";
import { useTheme } from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";
import * as S from "../styles/ChatHeader";

interface IChatHeaderProps {
  title?: string;
  onMenuPress: () => void;
  onOptionsPress?: () => void;
}

export const ChatHeader: React.FC<IChatHeaderProps> = ({
  title,
  onMenuPress,
  onOptionsPress,
}) => {
  const { t } = useI18n();
  const theme = useTheme() as DesignSystemTokens;
  const displayTitle = title || t("conversation.newConversation");

  return (
    <S.HeaderContainer>
      <S.HeaderLeft>
        <S.MenuButton onPress={onMenuPress}>
          <List size={24} color={theme.colors.black} />
        </S.MenuButton>
        <S.HeaderTitle>{displayTitle}</S.HeaderTitle>
      </S.HeaderLeft>

      {onOptionsPress && (
        <S.HeaderActions>
          <S.ActionButton onPress={onOptionsPress}>
            <DotsThreeVertical size={24} color={theme.colors.black} />
          </S.ActionButton>
        </S.HeaderActions>
      )}
    </S.HeaderContainer>
  );
};
