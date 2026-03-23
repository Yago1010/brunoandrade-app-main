import { View, Text, Animated, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const StyledSafeAreaView = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.background?.primary ?? "#0f0f0f"};
`;

export const BackgroundImageContainer = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
`;

export const BackgroundImage = styled(Image)`
  width: 100%;
  height: 100%;
  opacity: 1;
  z-index: 0;
`;

export const ContentWrapper = styled(View)`
  flex: 1;
  z-index: 1;
`;

export const Container = styled(View)`
  flex: 1;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const ContentContainer = styled(View)`
  flex: 1;
  padding-vertical: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  justify-content: space-between;
`;

export const StepContainer = styled(Animated.View)`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const StepContainerSituation = styled(Animated.View)`
  flex: 1;
  align-items: center;
`;

export const TextContainer = styled(View)`
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  width: 100%;
`;

export const TextContainerInput = styled(View)`
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  width: 100%;
`;

export const TextContainerSingleSelect = styled(View)`
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  width: 100%;
  padding-top: 0px;
  margin-top: -32px;
`;

export const Title = styled(Text)`
  color: #ffffff;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 28px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
  text-align: center;
  width: 100%;
`;

export const TitleSingleSelect = styled(Text)`
  color: #ffffff;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 28px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  margin-bottom: 32px;
  text-align: center;
  width: 100%;
`;

export const TitleInput = styled(Text)`
  color: #ffffff;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 28px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
  text-align: center;
  width: 100%;
`;

export const Subtitle = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  text-align: center;
`;

export const SubtitleMultiSelect = styled(Text)`
  color: #828383;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  line-height: 16px;
  letter-spacing: -0.32px;
  text-align: center;
  margin-top: -24px;
  margin-bottom: 24px;
`;

export const SubtitleHoursPicker = styled(Text)`
  color: #828687;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: -0.32px;
  text-align: center;
`;

export const InputContainer = styled(View)`
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.base};
`;

export const InputContainerCompact = styled(View)`
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: 24px;
  padding-top: 20px;
`;

export const InputContainerName = styled(View)`
  width: 100%;
  gap: 25px;
  margin-top: 0px;
  padding-top: 0px;
`;

export const ButtonContainer = styled(View)`
  width: 100%;
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  padding-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const TransitionIconContainer = styled(View)`
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const ScreenPermissionTextFirst = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 30px;
  line-height: 33px;
  letter-spacing: -0.6px;
  text-align: center;
  margin-bottom: 16px;
`;

export const ScreenPermissionText = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
  margin-bottom: 16px;
`;

export const ScreenPermissionTextHighlight = styled(Text)`
  color: #4a9eff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
`;

export const ScreenPermissionTextRow = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 16px;
`;

export const ScientificResearchText = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
  margin-bottom: 32px;
`;

export const ScientificResearchTextHighlight = styled(Text)`
  color: #4a9eff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
`;

export const ScientificResearchTextRow = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
  margin-bottom: 32px;
  margin-top: -32px;
`;

export const ScientificTopicContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 24px;
  width: 100%;
  gap: 16px;
`;

export const ScientificTopicText = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  flex: 1;
  margin-right: 16px;
`;

export const ScientificCircleContainer = styled(View)`
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const ScientificCircleText = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
  margin-top: 6px;
`;

export const ScientificReferencesContainer = styled(View)`
  margin-top: 32px;
  width: 100%;
`;

export const ScientificReferencesTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 20px;
  line-height: 22px;
  letter-spacing: -0.4px;
  margin-bottom: 16px;
  text-align: left;
`;

export const ScientificReferenceItem = styled(View)`
  margin-bottom: 12px;
  width: 100%;
`;

export const ScientificReferenceText = styled(Text)`
  color: #cdecef;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 14px;
  line-height: 23.8px;
  letter-spacing: -0.28px;
`;

export const ScientificReferenceLink = styled(Text)`
  color: #cdecef;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 14px;
  line-height: 23.8px;
  letter-spacing: -0.28px;
  text-decoration-line: underline;
`;

export const NotificationPermissionTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 30px;
  line-height: 33px;
  letter-spacing: -0.6px;
  text-align: center;
  margin-bottom: 32px;
`;

export const NotificationCard = styled(View)<{ $isEnabled?: boolean }>`
  background-color: ${({ $isEnabled }: { $isEnabled?: boolean }) =>
    $isEnabled ? "#ffffff" : "#333333"};
  border-radius: 12px;
  padding: 20px;
  width: 100%;
  margin-bottom: 24px;
`;

export const NotificationCardHeader = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`;

export const NotificationSwitchContainer = styled(View)`
  padding: 0px;
  border: 2px solid #ffffff;
  border-radius: 50px;
  align-items: center;
  justify-content: center;
`;

export const NotificationSwitchWrapper = styled(View)`
  transform: scale(0.8);
`;

export const NotificationCardTitle = styled(Text)<{ $isEnabled?: boolean }>`
  color: ${({ $isEnabled }: { $isEnabled?: boolean }) =>
    $isEnabled ? "#000000" : "#ffffff"};
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 20px;
  line-height: 22px;
  letter-spacing: -0.4px;
  flex: 1;
  margin-right: 16px;
`;

export const NotificationCardText = styled(Text)<{ $isEnabled?: boolean }>`
  color: ${({ $isEnabled }: { $isEnabled?: boolean }) =>
    $isEnabled ? "#000000" : "#ffffff"};
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 14px;
  line-height: 22px;
  letter-spacing: -0.4px;
`;

export const AnalysisContainer = styled(View)`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: flex-start;
  position: relative;
`;

export const AnalysisHeader = styled(View)`
  width: 100%;
  align-items: center;
  justify-content: center;
  padding-top: 24px;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  margin-top: -15%;
`;

export const AnalysisHeaderText = styled(Text)`
  color: #838485;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: -0.32px;
  text-align: center;
`;

export const AnalysisContent = styled(View)`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  margin-top: 60px;
`;

export const SuitIconContainer = styled(View)`
  margin-bottom: 32px;
  align-items: center;
  justify-content: center;
`;

export const AnalysisText = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
  margin-bottom: 24px;
`;

export const ProgressBarContainer = styled(View)`
  width: 100%;
  margin-bottom: 32px;
`;

export const ProgressBarTrack = styled(View)`
  width: 100%;
  height: 8px;
  background-color: #2f2f2f;
  border-radius: 4px;
  overflow: visible;
  shadow-color: #ffffff;
  shadow-offset: 0px 0px;
  shadow-opacity: 0.8;
  shadow-radius: 6px;
  elevation: 15;
`;

export const TestimonialImageContainer = styled(View)`
  width: 100%;
  height: 260px;
  align-items: center;
  justify-content: center;
`;

export const CurrentEvaluationTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
  margin-bottom: 8px;
`;

export const CurrentEvaluationSubtitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 16px;
  line-height: 17.6px;
  letter-spacing: -0.32px;
  text-align: center;
  margin-bottom: 32px;
  opacity: 0.7;
`;

export const CurrentEvaluationMetricsContainer = styled(View)`
  width: 100%;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
`;

export const CurrentEvaluationMetricCard = styled(View)`
  width: 48%;
  margin-bottom: 24px;
  align-items: center;
`;

export const CurrentEvaluationMetricTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNextLTPro-Demi;
  font-weight: 600;
  font-size: 20px;
  line-height: 22px;
  letter-spacing: -0.4px;
  text-align: center;
  margin-bottom: 14px;
`;

export const CurrentEvaluationCircleContainer = styled(View)`
  margin-bottom: 14px;
  align-items: center;
  justify-content: center;
`;

export const CurrentEvaluationPercentage = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-weight: 600;
  font-size: 24px;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
`;
