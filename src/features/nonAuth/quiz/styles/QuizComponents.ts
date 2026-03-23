import { View, Text, Pressable, TextInput } from "react-native";
import styled from "styled-components";

import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

export const InputField = styled(TextInput)<{ $isValid?: boolean }>`
  width: 100%;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) =>
      theme.colors.input?.border ?? "#4a4742"};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.inverse ?? "#0f0f0f"};
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.input?.background ?? "#faf7f3"};
  min-height: 56px;
`;

export const QuizButton = styled(Pressable)<{ $disabled?: boolean }>`
  width: 100%;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  background-color: ${({
    theme,
    $disabled,
  }: {
    theme: DesignSystemTokens;
    $disabled?: boolean;
  }) => ($disabled ? theme.colors.primaryDisabled : theme.colors.primary)};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  align-items: center;
  justify-content: center;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primaryDark};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 2;
`;

export const QuizButtonText = styled(Text)<{ $disabled?: boolean }>`
  color: ${({
    theme,
    $disabled,
  }: {
    theme: DesignSystemTokens;
    $disabled?: boolean;
  }) => ($disabled ? theme.colors.textSecondary : theme.colors.textOnPrimary)};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
`;

export const OptionButton = styled(Pressable)<{ $selected?: boolean }>`
  width: 100%;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  background-color: ${({
    theme,
    $selected,
  }: {
    theme: DesignSystemTokens;
    $selected?: boolean;
  }) => ($selected ? theme.colors.primary : theme.colors.primarySoft)};
  align-items: center;
  justify-content: center;
`;

export const OptionButtonText = styled(Text)<{ $selected?: boolean }>`
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textOnPrimary};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
`;

export const DatePickerContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
`;

export const DatePickerItem = styled(View)`
  flex: 1;
  align-items: center;
`;

export const DatePickerLabel = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.tertiary};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const QuizStyledInput = styled(TextInput)<{ isValid: boolean }>`
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) =>
      theme.colors.input?.border ?? "#4a4742"};
  border-radius: 16px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.input?.background ?? "#faf7f3"};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.inverse ?? "#0f0f0f"};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  padding-vertical: 18px;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  min-height: 60px;
`;

export const QuizStyledTextArea = styled(TextInput)<{ isValid: boolean }>`
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) =>
      theme.colors.input?.border ?? "#4a4742"};
  border-radius: 8px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.input?.background ?? "#faf7f3"};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.inverse ?? "#0f0f0f"};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  min-height: 120px;
  text-align-vertical: top;
`;

export const QuizMainButton = styled(Pressable)<{ disabled: boolean }>`
  background-color: ${({
    theme,
    disabled,
  }: {
    theme: DesignSystemTokens;
    disabled: boolean;
  }) => (disabled ? theme.colors.primaryDisabled : theme.colors.primary)};
  border-radius: 9999px;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  align-items: center;
  justify-content: center;
  min-height: 48px;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primaryDark};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 2;
`;

export const QuizMainButtonText = styled(Text)<{ disabled: boolean }>`
  color: #ea3531;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 16px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
`;

export const QuizSingleSelectContainer = styled(View)`
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const QuizMultiSelectContainer = styled(View)`
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

export const QuizDatePickerMainContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-left: -10px;
`;

export const QuizDatePickerContainer = styled(View)`
  flex: 1;
  max-width: 150px;
`;

export const OtherValueText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.inverse ?? "#0f0f0f"};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  font-style: italic;
  text-align: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const StyledDatePicker = styled(View)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  width: 130px;
  height: 200px;
`;

export const QuizAudioContainer = styled(View)`
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

export const QuizAudioTimerContainer = styled(View)`
  align-items: center;
`;

export const QuizAudioTimerText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.primary ?? "#faf7f3"};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.bold};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

export const QuizAudioButton = styled(Pressable)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.full};
  width: 80px;
  height: 80px;
  align-items: center;
  justify-content: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primaryDark};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.15;
  shadow-radius: 8px;
  elevation: 4;
`;

export const QuizAudioTextButton = styled(Pressable)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.input?.nextButton ?? "#faf7f3"};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  padding-vertical: 16px;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  align-items: center;
  justify-content: center;
  min-height: 56px;
`;

export const QuizAudioTextButtonText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.inverse ?? "#0f0f0f"};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
`;

export const QuizInputToggleButton = styled(Pressable)`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md}
    ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  flex-direction: row;
  align-items: center;
  justify-content: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primaryDark};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`;

export const QuizInputToggleText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textOnPrimary};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
`;

export const QuizAudioChoiceContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const QuizAudioChoiceButton = styled(Pressable)<{
  $color: string;
  $isActive?: boolean;
}>`
  background-color: ${({ $color, $isActive }) => $color};
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0.6)};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.full};
  width: 70px;
  height: 70px;
  align-items: center;
  justify-content: center;
  shadow-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.black};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.08;
  shadow-radius: 4px;
  elevation: 2;
`;

export const QuizAudioChoiceText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.textSecondary};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const QuizAudioTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.xl};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.primary ?? "#faf7f3"};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xs};
`;

export const QuizAudioSubtitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.secondary ?? "#c8c5c0"};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const QuizToggleTextInput = styled(TextInput)<{ isValid: boolean }>`
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.input?.background ?? "#faf7f3"};
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) =>
      theme.colors.input?.border ?? "#4a4742"};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.inverse ?? "#0f0f0f"};
  width: 90%;
  max-width: 90%;
  min-width: 90%;
  min-height: 120px;
  text-align-vertical: top;
`;

export const RadioOptionCard = styled(Pressable)<{ isSelected: boolean }>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding-vertical: 16px;
  border-radius: 7px;
  background-color: ${({ isSelected }: { isSelected: boolean }) =>
    isSelected ? "#FFFFFF" : "#2F2F2F"};
  border-width: ${({ isSelected }: { isSelected: boolean }) =>
    isSelected ? "2px" : "2px"};
  border-color: #424242;
  margin-bottom: 24px;
  min-height: 45px;
`;

export const RadioOptionText = styled(Text)<{ isSelected: boolean }>`
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  color: ${({ isSelected }: { isSelected: boolean }) =>
    isSelected ? "#000000" : "#FFFFFF"};
  font-weight: 600;
  text-align: center;
`;

export const CheckboxOptionCard = styled(Pressable)<{ isSelected: boolean }>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding-vertical: 16px;
  padding-horizontal: 0px;
  border-radius: 7px;
  background-color: ${({ isSelected }: { isSelected: boolean }) =>
    isSelected ? "#FFFFFF" : "#2F2F2F"};
  border-width: 2px;
  border-color: #424242;
  margin-bottom: 24px;
  min-height: 45px;
`;

export const CheckboxOptionText = styled(Text)<{ isSelected: boolean }>`
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  color: ${({ isSelected }: { isSelected: boolean }) =>
    isSelected ? "#000000" : "#FFFFFF"};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  text-align: center;
`;

export const NextButton = styled(Pressable)<{ disabled?: boolean }>`
  background-color: #ffffff;
  opacity: ${({ disabled }: { disabled?: boolean }) => (disabled ? 0.5 : 1)};
  border-radius: 7px;
  border: 2px solid #424242;
  padding-vertical: 12px;
  padding-horizontal: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 45px;
`;

export const NextButtonContent = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const NextButtonText = styled(Text)<{ disabled?: boolean }>`
  color: #000000;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  line-height: 19.2px;
  letter-spacing: 0px;
  text-align: center;
`;

export const CharacterCounterContainer = styled(View)`
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
  align-items: flex-start;
`;

export const CharacterCounterText = styled(Text)<{
  $isMinimumMet: boolean;
}>`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.sm};
  color: ${({
    $isMinimumMet,
    theme,
  }: {
    $isMinimumMet: boolean;
    theme: DesignSystemTokens;
  }) =>
    $isMinimumMet
      ? (theme.colors.palette?.success?.[500] ?? "#10b981")
      : (theme.colors.palette?.warning?.[500] ?? "#f59e0b")};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
`;

//Info Screen Components
export const InfoContainer = styled(View)`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const InfoIcon = styled(Text)`
  font-size: 80px;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const InfoTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 24px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.primary ?? "#faf7f3"};
  text-align: center;
  line-height: 32px;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const InfoSubtitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 14px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.secondary ?? "#a8a29e"};
  text-align: center;
  line-height: 20px;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
`;

//Age Picker Components
export const AgePickerContainer = styled(View)`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  padding-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  width: 100%;
  min-height: 280px;
`;

//Hours Picker Components
export const HoursPickerContainer = styled(View)`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  width: 100%;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const HoursDisplayContainer = styled(View)`
  align-items: center;
  justify-content: center;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

export const HoursValue = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-Bold;
  font-size: 64px;
  font-weight: 700;
  line-height: 70px;
  letter-spacing: -1.28px;
  text-align: center;
`;

export const HoursUnit = styled(Text)`
  color: #828383;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: -0.32px;
  text-align: center;
`;

export const SliderContainer = styled(View)`
  width: 100%;
  height: 40px;
  justify-content: center;
  padding-horizontal: 12px;
`;

export const SliderTrack = styled(View)`
  width: 100%;
  height: 4px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
  overflow: hidden;
`;

export const AgeOption = styled(Pressable)<{ $isSelected: boolean }>`
  padding: 16px;
  margin-vertical: 4px;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  background-color: ${({
    $isSelected,
    theme,
  }: {
    $isSelected: boolean;
    theme: DesignSystemTokens;
  }) =>
    $isSelected
      ? (theme.colors.input?.nextButton ?? "#faf7f3")
      : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid
    ${({
      $isSelected,
      theme,
    }: {
      $isSelected: boolean;
      theme: DesignSystemTokens;
    }) =>
      $isSelected
        ? (theme.colors.input?.nextButton ?? "#faf7f3")
        : "rgba(255, 255, 255, 0.1)"};
`;

export const AgeOptionText = styled(Text)<{ $isSelected: boolean }>`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 18px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({
    $isSelected,
    theme,
  }: {
    $isSelected: boolean;
    theme: DesignSystemTokens;
  }) => ($isSelected ? (theme.colors.text?.inverse ?? "#0f0f0f") : "#faf7f3")};
  text-align: center;
`;

//Results Screen Components
export const ResultsContainer = styled(View)`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const ResultsTitle = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 24px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.primary ?? "#faf7f3"};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const BenefitsList = styled(View)`
  width: 100%;
  gap: 16px;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.xl};
`;

export const BenefitItem = styled(View)`
  flex-direction: row;
  align-items: flex-start;
  gap: 12px;
`;

export const CheckIcon = styled(Text)`
  font-size: 20px;
  color: #4a9eff;
  font-weight: bold;
`;

export const BenefitText = styled(Text)`
  flex: 1;
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 16px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.primary ?? "#faf7f3"};
  line-height: 24px;
`;

export const FistBumpContainer = styled(View)`
  align-items: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
`;

export const FistEmoji = styled(Text)`
  font-size: 80px;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

export const FistBumpText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 18px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.primary ?? "#faf7f3"};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

export const TapToContinue = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 14px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.secondary ?? "#a8a29e"};
  text-align: center;
`;

//Screen Time Permission Components
export const PermissionButtonContainer = styled(View)`
  width: 100%;
  align-items: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xl};
  gap: 16px;
`;

export const PermissionButton = styled(Pressable)`
  width: 100%;
  max-width: 300px;
  background-color: #4a9eff;
  padding: 16px 32px;
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.lg};
  align-items: center;
  justify-content: center;
  shadow-color: #4a9eff;
  shadow-offset: 0px 4px;
  shadow-opacity: 0.3;
  shadow-radius: 8px;
  elevation: 5;
`;

export const PermissionButtonText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 18px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.medium};
  color: #ffffff;
  text-align: center;
`;

export const PermissionStatusText = styled(Text)`
  font-family: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.fontFamily.primary};
  font-size: 14px;
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.regular};
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.text?.secondary ?? "#a8a29e"};
  text-align: center;
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;
