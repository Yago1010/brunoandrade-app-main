import { Brain, Heart, Target, Lightning } from "phosphor-react-native";
import React from "react";
import { ScrollView } from "react-native";

import { useI18n } from "../../../../shared/i18n";
import * as S from "../styles/QuickChatSection";

interface ISuggestion {
  id: string;
  textKey: string;
  icon: string;
  color: string;
}

const suggestions: ISuggestion[] = [
  {
    id: "1",
    textKey: "productivity",
    icon: "lightning",
    color: "#FFD700",
  },
  {
    id: "2",
    textKey: "anxietyHelp",
    icon: "heart",
    color: "#FC358B",
  },
  {
    id: "3",
    textKey: "personalGoals",
    icon: "target",
    color: "#00CF3E",
  },
  {
    id: "4",
    textKey: "stress",
    icon: "brain",
    color: "#0f0f0f",
  },
];

const getIconComponent = (iconName: string, color: string) => {
  const icons: { [key: string]: JSX.Element } = {
    lightning: <Lightning size={20} color={color} weight="fill" />,
    heart: <Heart size={20} color={color} weight="fill" />,
    target: <Target size={20} color={color} weight="fill" />,
    brain: <Brain size={20} color={color} weight="fill" />,
  };
  return icons[iconName] || <Brain size={20} color={color} weight="fill" />;
};

interface IQuickChatSectionProps {
  onSuggestionPress: (text: string) => void;
}

export const QuickChatSection: React.FC<IQuickChatSectionProps> = ({
  onSuggestionPress,
}) => {
  const { t } = useI18n();

  const getSuggestionText = (key: string) => {
    const texts: { [key: string]: string } = {
      productivity: "Como melhorar minha produtividade?",
      anxietyHelp: t("common.home.quickChats.anxietyHelp"),
      personalGoals: t("common.home.quickChats.personalGoals"),
      stress: "Como lidar com o estresse?",
    };
    return texts[key] || "";
  };

  return (
    <S.SectionContainer>
      <S.SectionHeader>
        <S.SectionTitle>Conversas Rápidas</S.SectionTitle>
        <S.SectionSubtitle>
          Toque em uma sugestão para começar
        </S.SectionSubtitle>
      </S.SectionHeader>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 20 }}
      >
        {suggestions.map((suggestion) => (
          <S.SuggestionCard
            key={suggestion.id}
            onPress={() =>
              onSuggestionPress(getSuggestionText(suggestion.textKey))
            }
          >
            <S.IconContainer
              style={{ backgroundColor: `${suggestion.color}20` }}
            >
              {getIconComponent(suggestion.icon, suggestion.color)}
            </S.IconContainer>
            <S.SuggestionText>
              {getSuggestionText(suggestion.textKey)}
            </S.SuggestionText>
          </S.SuggestionCard>
        ))}
      </ScrollView>
    </S.SectionContainer>
  );
};
