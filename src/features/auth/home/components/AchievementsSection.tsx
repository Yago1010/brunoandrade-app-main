import { Trophy } from "phosphor-react-native";
import React from "react";
import { ScrollView } from "react-native";

import { useI18n } from "../../../../shared/i18n";
import * as S from "../styles/AchievementsSection";

interface IAchievement {
  id: string;
  title: string;
  description: string;
  progress: number;
}

const mockAchievements: IAchievement[] = [];

interface IAchievementCardProps {
  achievement: IAchievement;
}

const AchievementCard: React.FC<IAchievementCardProps> = ({ achievement }) => {
  return (
    <S.AchievementCard>
      <S.IconContainer>
        <Trophy size={24} color="#5BA4FF" weight="regular" />
      </S.IconContainer>

      <S.CardContent>
        <S.AchievementTitle>{achievement.title}</S.AchievementTitle>
        <S.AchievementDescription>
          {achievement.description}
        </S.AchievementDescription>

        <S.ProgressContainer>
          <S.ProgressBar>
            <S.ProgressFill style={{ width: `${achievement.progress}%` }} />
          </S.ProgressBar>
        </S.ProgressContainer>
      </S.CardContent>
    </S.AchievementCard>
  );
};

export const AchievementsSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <S.SectionContainer>
      <S.SectionHeader>
        <S.SectionTitle>{t("home.achievements.title")}</S.SectionTitle>
      </S.SectionHeader>

      {mockAchievements.length === 0 ? (
        <S.EmptyStateContainer>
          <S.EmptyStateText>
            {t("home.achievements.emptyState")}
          </S.EmptyStateText>
        </S.EmptyStateContainer>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 20 }}
        >
          {mockAchievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </ScrollView>
      )}
    </S.SectionContainer>
  );
};
