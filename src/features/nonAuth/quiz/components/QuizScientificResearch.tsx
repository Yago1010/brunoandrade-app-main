import React from "react";
import Svg, { Circle } from "react-native-svg";

import { useI18n } from "../../../../shared/i18n";
import * as SS from "../styles/QuizScreen";

export const QuizScientificResearch: React.FC = () => {
  const { t } = useI18n();

  const topics = [
    {
      text: "quiz.steps.scientificResearch.topic1",
      percentage: 38,
    },
    {
      text: "quiz.steps.scientificResearch.topic2",
      percentage: 15,
    },
    {
      text: "quiz.steps.scientificResearch.topic3",
      percentage: 23,
    },
  ];

  const references = [
    {
      title: "quiz.steps.scientificResearch.ref1.title",
      domain: "quiz.steps.scientificResearch.ref1.domain",
    },
    {
      title: "quiz.steps.scientificResearch.ref2.title",
      domain: "quiz.steps.scientificResearch.ref2.domain",
    },
    {
      title: "quiz.steps.scientificResearch.ref3.title",
      domain: "quiz.steps.scientificResearch.ref3.domain",
    },
    {
      title: "quiz.steps.scientificResearch.ref4.title",
      domain: "quiz.steps.scientificResearch.ref4.domain",
    },
    {
      title: "quiz.steps.scientificResearch.ref5.title",
      domain: "quiz.steps.scientificResearch.ref5.domain",
    },
    {
      title: "quiz.steps.scientificResearch.ref6.title",
      domain: "quiz.steps.scientificResearch.ref6.domain",
    },
  ];

  return (
    <SS.TextContainer>
      <SS.ScientificResearchTextRow>
        {t("quiz.steps.scientificResearch.text1")}{" "}
        <SS.ScientificResearchTextHighlight>
          {t("quiz.steps.scientificResearch.highlight1")}
        </SS.ScientificResearchTextHighlight>{" "}
        {t("quiz.steps.scientificResearch.text2")}{" "}
        <SS.ScientificResearchTextHighlight>
          {t("quiz.steps.scientificResearch.highlight2")}
        </SS.ScientificResearchTextHighlight>{" "}
        {t("quiz.steps.scientificResearch.text3")}{" "}
        <SS.ScientificResearchTextHighlight>
          {t("quiz.steps.scientificResearch.highlight3")}
        </SS.ScientificResearchTextHighlight>{" "}
        {t("quiz.steps.scientificResearch.text4")}.
      </SS.ScientificResearchTextRow>

      {topics.map((topic, index) => {
        const size = 36;
        const strokeWidth = 4;
        const radius = (size - strokeWidth) / 2;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (topic.percentage / 100) * circumference;

        return (
          <SS.ScientificTopicContainer key={index}>
            <SS.ScientificTopicText>{t(topic.text)}</SS.ScientificTopicText>
            <SS.ScientificCircleContainer>
              <Svg width={size} height={size}>
                <Circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke="#ffffff"
                  strokeWidth={strokeWidth}
                  fill="none"
                />
                <Circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke="#4a9eff"
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                />
              </Svg>
            </SS.ScientificCircleContainer>
            <SS.ScientificCircleText>
              {topic.percentage}%
            </SS.ScientificCircleText>
          </SS.ScientificTopicContainer>
        );
      })}

      <SS.ScientificReferencesContainer>
        <SS.ScientificReferencesTitle>
          {t("quiz.steps.scientificResearch.referencesTitle")}
        </SS.ScientificReferencesTitle>
        {references.map((ref, index) => (
          <SS.ScientificReferenceItem key={index}>
            <SS.ScientificReferenceText>
              {t(ref.title)}{" "}
              <SS.ScientificReferenceLink>
                {t(ref.domain)}
              </SS.ScientificReferenceLink>
            </SS.ScientificReferenceText>
          </SS.ScientificReferenceItem>
        ))}
      </SS.ScientificReferencesContainer>
    </SS.TextContainer>
  );
};
