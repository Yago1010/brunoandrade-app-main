import { LinearGradient } from "expo-linear-gradient";
import { X } from "phosphor-react-native";
import React, { useState, useEffect, useMemo } from "react";
import { Modal } from "react-native";
import { View, Text, TouchableOpacity, Pressable } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import styled from "styled-components";
import { useTheme } from "styled-components";

import { useI18n } from "../../../../shared/i18n";
import type { DesignSystemTokens } from "../../../../shared/ui/types/designTokens";

interface IDatePickerModalProps {
  isVisible: boolean;
  onClose: () => void;
  onConfirm: (date: string) => void;
  initialDate?: string;
}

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
`;

const Container = styled(View)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

const CloseButton = styled(TouchableOpacity)`
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.xs};
`;

const FormContainer = styled(View)`
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

const InputGroup = styled(View)`
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

const Label = styled(Text)`
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.lg};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
  color: ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.black};
  text-align: center;
  margin-bottom: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.spacing.md};
`;

const DropdownRow = styled(View)`
  flex-direction: row;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
`;

const StyledDropdown = styled(Dropdown)`
  flex: 1;
  height: 50px;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.white};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  padding: 0 ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.sm};
  border: 1px solid #e0e0e0;
`;

const ActionsContainer = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  gap: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  margin-top: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.lg};
`;

const SaveButton = styled(TouchableOpacity)`
  flex: 1;
  background-color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.primary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  align-items: center;
`;

const SaveButtonText = styled(Text)`
  color: white;
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
`;

const CancelButton = styled(TouchableOpacity)`
  flex: 1;
  background-color: transparent;
  border: 1px solid
    ${({ theme }: { theme: DesignSystemTokens }) => theme.colors.secondary};
  border-radius: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.borderRadius.md};
  padding: ${({ theme }: { theme: DesignSystemTokens }) => theme.spacing.md};
  align-items: center;
`;

const CancelButtonText = styled(Text)`
  color: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.colors.secondary};
  font-size: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.sizes.base};
  font-weight: ${({ theme }: { theme: DesignSystemTokens }) =>
    theme.typography.weights.semiBold};
`;

export const DatePickerModal: React.FC<IDatePickerModalProps> = ({
  isVisible,
  onClose,
  onConfirm,
  initialDate,
}) => {
  const { t } = useI18n();
  const theme = useTheme() as DesignSystemTokens;

  const currentYear = new Date().getFullYear();

  const [day, setDay] = useState("01");
  const [month, setMonth] = useState("01");
  const [year, setYear] = useState(currentYear.toString());

  const maxDays = useMemo(() => {
    const daysInMonth = new Date(
      parseInt(year, 10),
      parseInt(month, 10),
      0
    ).getDate();
    return daysInMonth;
  }, [month, year]);

  const daysData = useMemo(() => {
    return Array.from({ length: maxDays }, (_, i) => {
      const dayStr = (i + 1).toString().padStart(2, "0");
      return { label: dayStr, value: dayStr };
    });
  }, [maxDays]);

  const monthsData = useMemo(
    () => [
      { label: t("common.months.january"), value: "01" },
      { label: t("common.months.february"), value: "02" },
      { label: t("common.months.march"), value: "03" },
      { label: t("common.months.april"), value: "04" },
      { label: t("common.months.may"), value: "05" },
      { label: t("common.months.june"), value: "06" },
      { label: t("common.months.july"), value: "07" },
      { label: t("common.months.august"), value: "08" },
      { label: t("common.months.september"), value: "09" },
      { label: t("common.months.october"), value: "10" },
      { label: t("common.months.november"), value: "11" },
      { label: t("common.months.december"), value: "12" },
    ],
    [t]
  );

  const yearsData = useMemo(() => {
    return Array.from({ length: 100 }, (_, i) => {
      const yearNum = currentYear - i;
      return { label: yearNum.toString(), value: yearNum.toString() };
    });
  }, [currentYear]);

  useEffect(() => {
    if (initialDate) {
      const parts = initialDate.split("/");
      if (parts.length === 3) {
        setDay(parts[0]);
        setMonth(parts[1]);
        setYear(parts[2]);
      }
    }
  }, [initialDate]);

  useEffect(() => {
    const dayNum = parseInt(day, 10);
    if (dayNum > maxDays) {
      setDay(maxDays.toString().padStart(2, "0"));
    }
  }, [day, maxDays]);

  const handleClose = () => {
    onClose();
  };

  const handleConfirm = () => {
    const formattedDate = `${day}/${month}/${year}`;
    onConfirm(formattedDate);
    onClose();
  };

  return (
    <Modal visible={isVisible} transparent animationType="fade">
      <Overlay activeOpacity={1} onPress={handleClose}>
        <GradientContainer
          colors={["#FFFFFF", "#F8F9FA"]}
          locations={[0, 0.9]}
          onStartShouldSetResponder={() => true}
        >
          <Container>
            <Header>
              <CloseButton onPress={handleClose}>
                <X size={24} color={theme.colors.black} />
              </CloseButton>
            </Header>
            <FormContainer>
              <Label>{t("profile.editProfile.birthDate")}</Label>
              <DropdownRow>
                <StyledDropdown
                  data={daysData}
                  labelField="label"
                  valueField="value"
                  placeholder={t("common.placeholders.day")}
                  value={day}
                  onChange={(item) => setDay(item.value)}
                  style={{ fontSize: 14 }}
                  placeholderStyle={{ fontSize: 14, color: "#999" }}
                  showsVerticalScrollIndicator={false}
                />
                <StyledDropdown
                  data={monthsData}
                  labelField="label"
                  valueField="value"
                  placeholder={t("common.placeholders.month")}
                  value={month}
                  onChange={(item) => setMonth(item.value)}
                  style={{ fontSize: 14 }}
                  placeholderStyle={{ fontSize: 14, color: "#999" }}
                  showsVerticalScrollIndicator={false}
                />
                <StyledDropdown
                  data={yearsData}
                  labelField="label"
                  valueField="value"
                  placeholder={t("common.placeholders.year")}
                  value={year}
                  onChange={(item) => setYear(item.value)}
                  style={{ fontSize: 14 }}
                  placeholderStyle={{ fontSize: 14, color: "#999" }}
                  showsVerticalScrollIndicator={false}
                />
              </DropdownRow>
            </FormContainer>
            <ActionsContainer>
              <SaveButton onPress={handleConfirm}>
                <SaveButtonText>{t("common.buttons.save")}</SaveButtonText>
              </SaveButton>
              <CancelButton onPress={handleClose}>
                <CancelButtonText>
                  {t("common.buttons.cancel")}
                </CancelButtonText>
              </CancelButton>
            </ActionsContainer>
          </Container>
        </GradientContainer>
      </Overlay>
    </Modal>
  );
};
