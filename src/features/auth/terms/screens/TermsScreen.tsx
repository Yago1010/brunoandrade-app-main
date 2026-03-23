import { CaretRight, FileText, Shield } from "phosphor-react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { useI18n } from "../../../../shared/i18n";
import { EditProfileHeader } from "../../profile/components/EditProfileHeader";
import { useTerms } from "../hooks";
import * as S from "../styles/TermsScreen";

interface ITermsScreenProps {
  onClose: () => void;
}

export const TermsScreen: React.FC<ITermsScreenProps> = ({ onClose }) => {
  const { t } = useI18n();
  const { handleOpenTermsOfService, handleOpenPrivacyPolicy } = useTerms();

  return (
    <S.GradientContainer
      colors={["#0f0f0f", "#0f0f0f"]}
      locations={[0, 0.9]}
      style={{ flex: 1 }}
    >
      <S.Container>
        <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
          <EditProfileHeader
            onBack={onClose}
            title={t("profile.terms.title")}
          />

          <S.ContentContainer>
            <S.Section>
              <S.MenuItemWrapper>
                <S.MenuItem onPress={handleOpenTermsOfService}>
                  <S.MenuItemContent>
                    <S.MenuItemIcon>
                      <FileText size={24} color="#faf7f3" weight="fill" />
                    </S.MenuItemIcon>
                    <S.MenuItemText>
                      {t("profile.terms.termsOfService")}
                    </S.MenuItemText>
                    <CaretRight size={20} color="#faf7f3" />
                  </S.MenuItemContent>
                </S.MenuItem>
                <S.Divider />
              </S.MenuItemWrapper>

              <S.MenuItemWrapper>
                <S.MenuItem onPress={handleOpenPrivacyPolicy}>
                  <S.MenuItemContent>
                    <S.MenuItemIcon>
                      <Shield size={24} color="#faf7f3" weight="fill" />
                    </S.MenuItemIcon>
                    <S.MenuItemText>
                      {t("profile.terms.privacyPolicy")}
                    </S.MenuItemText>
                    <CaretRight size={20} color="#faf7f3" />
                  </S.MenuItemContent>
                </S.MenuItem>
                <S.Divider />
              </S.MenuItemWrapper>
            </S.Section>
          </S.ContentContainer>
        </SafeAreaView>
      </S.Container>
    </S.GradientContainer>
  );
};
