import React from "react";
import { Image } from "react-native";
import styled from "styled-components/native";

import { ASSETS } from "../../../../app/constants/assets";
import { useI18n } from "../../../../shared/i18n/hooks/useI18n";

export const QuizTestimonial: React.FC = () => {
  const { t } = useI18n();

  const renderHighlightedText = (text: string, highlights: string[]) => {
    let result = text;
    const parts: { text: string; highlighted: boolean }[] = [];
    let lastIndex = 0;

    highlights.forEach((highlight) => {
      const index = result.indexOf(highlight, lastIndex);
      if (index !== -1) {
        if (index > lastIndex) {
          parts.push({
            text: result.slice(lastIndex, index),
            highlighted: false,
          });
        }
        parts.push({ text: highlight, highlighted: true });
        lastIndex = index + highlight.length;
      }
    });

    if (lastIndex < result.length) {
      parts.push({ text: result.slice(lastIndex), highlighted: false });
    }

    return (
      <TopText>
        {parts.map((part, index) =>
          part.highlighted ? (
            <HighlightedText key={index}>{part.text}</HighlightedText>
          ) : (
            <React.Fragment key={index}>{part.text}</React.Fragment>
          )
        )}
      </TopText>
    );
  };

  return (
    <TestimonialContainer>
      <TopContentContainer>
        {renderHighlightedText(t("quiz.steps.testimonial.topText"), [
          t("quiz.steps.testimonial.highlight"),
        ])}
      </TopContentContainer>

      <MiddleContentContainer>
        <BeforeAfterImage
          source={ASSETS.beforeAfter.protocol}
          resizeMode="contain"
        />

        <TestimonialCard>
          <TestimonialHeader>
            <TestimonialName>
              {t("quiz.steps.testimonial.name")}
            </TestimonialName>
            <StarsImage
              source={ASSETS.beforeAfter.stars}
              resizeMode="contain"
            />
          </TestimonialHeader>

          <TestimonialText>{t("quiz.steps.testimonial.text")}</TestimonialText>
        </TestimonialCard>
      </MiddleContentContainer>
    </TestimonialContainer>
  );
};

const TestimonialContainer = styled.View`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 40px;
`;

const TopContentContainer = styled.View`
  width: 100%;
  align-items: center;
  margin-top: 20px;
`;

const TopText = styled.Text`
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
  color: #ffffff;
  margin-bottom: 32px;
`;

const HighlightedText = styled.Text`
  color: #0084ff;
`;

const MiddleContentContainer = styled.View`
  width: 100%;
  align-items: center;
  flex: 1;
  justify-content: center;
`;

const BeforeAfterImage = styled(Image)`
  width: 100%;
  height: 200px;
  margin-bottom: 24px;
`;

const TestimonialCard = styled.View`
  width: 100%;
  height: 150px;
  background-color: #333333;
  border-radius: 7px;
  padding: 16px;
  justify-content: space-between;
`;

const TestimonialHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const TestimonialName = styled.Text`
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 14px;
  letter-spacing: -0.28px;
  color: #ffffff;
`;

const StarsImage = styled(Image)`
  width: 80px;
  height: 16px;
`;

const TestimonialText = styled.Text`
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 12px;
  letter-spacing: -0.24px;
  color: #ffffff;
`;
