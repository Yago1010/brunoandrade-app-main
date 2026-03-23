import { LinearGradient } from "expo-linear-gradient";
import { Check, GlobeHemisphereWest, X } from "phosphor-react-native";
import React from "react";
import { View, Text, Pressable, Modal, TouchableOpacity } from "react-native";
import styled from "styled-components";
import { useTheme } from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { Language } from "../../../../shared/i18n/types/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

const Overlay = styled(TouchableOpacity)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
`;

const GradientContainer = styled(LinearGradient)`
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.xl};
  width: 90%;
  max-width: 380px;
  max-height: 85%;
`;

const Container = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.lg};
`;

const CloseButton = styled(TouchableOpacity)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

const Content = styled(View)`
  width: 100%;
`;

const IconContainer = styled(View)`
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
  align-items: center;
`;

const LanguageList = styled(View)`
  width: 100%;
`;

interface ILanguageItemProps {
  isSelected?: boolean;
}

const LanguageItem = styled(Pressable)<ILanguageItemProps>`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  background-color: ${({ isSelected }) =>
    isSelected ? "#faf7f3" : "#1a1a1a"};
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.sm};
`;

const LanguageInfo = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const FlagText = styled(Text)`
  font-size: 24px;
  margin-right: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

const LanguageName = styled(Text)<ILanguageItemProps>`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({
    theme,
    isSelected,
  }: {
    theme: DesignSystemTokens;
    isSelected?: boolean;
  }) =>
    isSelected
      ? theme.typography.weights.semiBold
      : theme.typography.weights.regular};
  color: ${({ isSelected }: { isSelected?: boolean }) =>
    isSelected ? "#0f0f0f" : "#c8c5c0"};
`;

interface ILanguageModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const languages = [
  { code: "pt", name: "Português", flag: "🇧🇷" },
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
];

export const LanguageModal: React.FC<ILanguageModalProps> = ({
  isVisible,
  onClose,
}) => {
  const { t, currentLanguage, changeLanguage } = useI18n();
  const theme = useTheme() as DesignSystemTokens;

  const handleSelectLanguage = async (languageCode: string) => {
    await changeLanguage(languageCode as Language);
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <Modal visible={isVisible} transparent animationType="fade">
      <Overlay onPress={handleClose} activeOpacity={1}>
        <GradientContainer colors={["#0f0f0f", "#0f0f0f"]} locations={[0, 0.9]}>
          <Container>
            <Header>
              <CloseButton onPress={handleClose}>
                <X size={24} color="#faf7f3" />
              </CloseButton>
            </Header>

            <Content>
              <IconContainer>
                <GlobeHemisphereWest size={48} color="#faf7f3" weight="fill" />
              </IconContainer>

              <LanguageList>
                {languages.map((language) => (
                  <LanguageItem
                    key={language.code}
                    onPress={() => handleSelectLanguage(language.code)}
                    isSelected={currentLanguage === language.code}
                  >
                    <LanguageInfo>
                      <FlagText>{language.flag}</FlagText>
                      <LanguageName
                        isSelected={currentLanguage === language.code}
                      >
                        {language.name}
                      </LanguageName>
                    </LanguageInfo>
                    {currentLanguage === language.code && (
                      <Check
                        size={20}
                        color={theme.colors.primary}
                        weight="bold"
                      />
                    )}
                  </LanguageItem>
                ))}
              </LanguageList>
            </Content>
          </Container>
        </GradientContainer>
      </Overlay>
    </Modal>
  );
};
