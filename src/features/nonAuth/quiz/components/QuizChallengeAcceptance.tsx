import React from "react";
import { View } from "react-native";
import styled from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import * as SS from "../styles/QuizScreen";
import { QuizTextHighlight } from "./QuizTextHighlight";

const ChallengeAcceptanceHeader = styled(View)`
  width: 100%;
  align-items: center;
  justify-content: center;
  padding-top: 24px;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  margin-top: -5%;
`;

export const QuizChallengeAcceptance: React.FC = () => {
  const { t } = useI18n();

  const lines = [
    {
      text: t("quiz.steps.challengeAcceptance.group1.line1"),
    },
    {
      text: t("quiz.steps.challengeAcceptance.group2.line1"),
    },
    {
      text: t("quiz.steps.challengeAcceptance.group3.line1.text"),
      highlights: [t("quiz.steps.challengeAcceptance.group3.line1.highlight")],
    },
    {
      text: t("quiz.steps.challengeAcceptance.group4.line1"),
    },
    {
      text: t("quiz.steps.challengeAcceptance.group5.line1"),
    },
  ];

  return (
    <SS.AnalysisContainer>
      <ChallengeAcceptanceHeader>
        <SS.AnalysisHeaderText>
          {t("quiz.steps.analysis.header")}
        </SS.AnalysisHeaderText>
      </ChallengeAcceptanceHeader>

      <QuizTextHighlight lines={lines} />
    </SS.AnalysisContainer>
  );
};
