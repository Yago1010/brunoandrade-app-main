import React, { useCallback, useMemo } from "react";

import { useLanguageDropdown } from "../hooks/useLanguageDropdown";
import {
  StyledDropdown,
  ItemContainer,
  ItemFlag,
  ItemLabel,
  SelectedFlag,
  Chevron,
} from "../styles/LanguageDropdown";
import type { ILanguageItemRenderProps } from "../types/components";

export const LanguageDropdown: React.FC = () => {
  const {
    t,
    currentLanguage,
    selectedLanguageData,
    dropdownData,
    isOpen,
    isFocus,
    handleLanguageSelect,
    onFocus,
    onBlur,
  } = useLanguageDropdown();

  const renderItem = useCallback((item: ILanguageItemRenderProps) => {
    return (
      <ItemContainer>
        <ItemFlag>{item.flag}</ItemFlag>
        <ItemLabel>{item.displayCode}</ItemLabel>
      </ItemContainer>
    );
  }, []);

  const renderLeftIcon = useCallback(() => {
    return <SelectedFlag>{selectedLanguageData?.flag}</SelectedFlag>;
  }, [selectedLanguageData?.flag]);

  const renderRightIcon = useCallback(() => {
    return <Chevron isFocus={isFocus}>▼</Chevron>;
  }, [isFocus]);

  const placeholder = useMemo(() => t("welcome.selectLanguage"), [t]);

  const accessibilityLabel = useMemo(
    () =>
      `${t("welcome.selectLanguage")}: ${selectedLanguageData?.code.toUpperCase()}`,
    [t, selectedLanguageData?.code]
  );

  const flatListProps = useMemo(
    () => ({
      keyboardShouldPersistTaps: "handled" as const,
    }),
    []
  );

  return (
    <StyledDropdown
      isFocus={isFocus}
      data={dropdownData}
      maxHeight={300}
      labelField="displayCode"
      valueField="code"
      placeholder={placeholder}
      searchPlaceholder="Search..."
      value={currentLanguage}
      onFocus={onFocus}
      onBlur={onBlur}
      onChange={handleLanguageSelect}
      renderLeftIcon={renderLeftIcon}
      renderRightIcon={renderRightIcon}
      renderItem={renderItem}
      autoScroll={false}
      flatListProps={flatListProps}
      accessibilityLabel={accessibilityLabel}
      selectedTextStyle={{ fontSize: 12, color: "#ffffff" }}
      placeholderStyle={{ fontSize: 12, color: "#ffffff" }}
    />
  );
};
