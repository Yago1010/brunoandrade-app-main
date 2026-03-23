import React, { useState } from "react";
import { Controller } from "react-hook-form";
import { TouchableOpacity } from "react-native";

import { firestoreService } from "../../../../services/firebase/firestoreService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import { useEditProfile } from "../hooks";
import * as S from "../styles/editProfile";

import { DatePickerModal } from "./DatePickerModal";

export const EditProfile: React.FC = () => {
  const { t } = useI18n();
  const { user } = useAuthState();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isSavingGender, setIsSavingGender] = useState(false);
  const {
    control,
    errors,
    isLoadingProfile,
    handleSubmitProfile,
    onSubmitProfile,
    setValue,
  } = useEditProfile();

  const handleGenderChange = async (newGender: string) => {
    if (!user?.id || isSavingGender) return;

    setIsSavingGender(true);
    setValue("gender", newGender);

    try {
      await firestoreService.updateUserProfile(user.id, { gender: newGender });
    } catch (error) {
      console.error("Error updating gender:", error);
      setValue("gender", control._formValues.gender || "male");
    } finally {
      setIsSavingGender(false);
    }
  };

  return (
    <S.ScrollContainer showsVerticalScrollIndicator={false}>
      <S.ContentContainer>
        <S.FormContainer>
          <S.SectionTitle>
            {t("profile.editProfile.personalData")}
          </S.SectionTitle>

          <S.FormField>
            <S.Label>{t("profile.editProfile.firstName")}</S.Label>
            <Controller
              control={control}
              name="firstName"
              render={({ field: { onChange, value } }) => (
                <S.InputContainer>
                  <S.WhiteInput
                    value={value}
                    onChangeText={onChange}
                    placeholder={t("profile.editProfile.firstNamePlaceholder")}
                    placeholderTextColor="#999999"
                    hasError={!!errors.firstName}
                    editable={false}
                    style={{ opacity: 0.6 }}
                  />
                  {errors.firstName && (
                    <S.ErrorText>{errors.firstName.message}</S.ErrorText>
                  )}
                </S.InputContainer>
              )}
            />
          </S.FormField>

          <S.FormField>
            <S.Label>{t("profile.editProfile.lastName")}</S.Label>
            <Controller
              control={control}
              name="lastName"
              render={({ field: { onChange, value } }) => (
                <S.InputContainer>
                  <S.WhiteInput
                    value={value ?? ""}
                    onChangeText={onChange}
                    placeholder={t("profile.editProfile.lastNamePlaceholder")}
                    placeholderTextColor="#999999"
                    hasError={!!errors.lastName}
                    editable={false}
                    style={{ opacity: 0.6 }}
                  />
                  {errors.lastName && (
                    <S.ErrorText>{errors.lastName.message}</S.ErrorText>
                  )}
                </S.InputContainer>
              )}
            />
          </S.FormField>

          <S.FormField>
            <S.Label>{t("profile.editProfile.email")}</S.Label>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <S.InputContainer>
                  <S.WhiteInput
                    value={value ?? ""}
                    onChangeText={onChange}
                    placeholder={t("profile.editProfile.emailPlaceholder")}
                    placeholderTextColor="#999999"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    hasError={!!errors.email}
                    editable={false}
                    style={{ opacity: 0.6 }}
                  />
                  {errors.email && (
                    <S.ErrorText>{errors.email.message}</S.ErrorText>
                  )}
                </S.InputContainer>
              )}
            />
          </S.FormField>

          <S.FormField>
            <S.Label>{t("profile.editProfile.birthDate")}</S.Label>
            <Controller
              control={control}
              name="birthDate"
              render={({ field: { value } }) => (
                <TouchableOpacity
                  onPress={() => setShowDatePicker(true)}
                  activeOpacity={0.7}
                  disabled={true}
                  style={{ opacity: 0.6 }}
                >
                  <S.InputContainer>
                    <S.WhiteInput
                      value={value ?? ""}
                      placeholder="DD/MM/AAAA"
                      placeholderTextColor="#999999"
                      editable={false}
                      hasError={!!errors.birthDate}
                      pointerEvents="none"
                      style={{ opacity: 0.6 }}
                    />
                    {errors.birthDate && (
                      <S.ErrorText>{errors.birthDate.message}</S.ErrorText>
                    )}
                  </S.InputContainer>
                </TouchableOpacity>
              )}
            />
          </S.FormField>

          <S.FormField>
            <S.Label>{t("profile.editProfile.gender")}</S.Label>
            <Controller
              control={control}
              name="gender"
              render={({ field: { value } }) => {
                const gender = value || "male";
                return gender === "other" ? (
                  <S.GenderContainer>
                    <S.GenderButton
                      isSelected={true}
                      onPress={() => {}}
                      isFirst
                    >
                      <S.GenderButtonText isSelected={true}>
                        {t("profile.editProfile.gender.other")}
                      </S.GenderButtonText>
                    </S.GenderButton>
                    <S.GenderButton
                      isSelected={false}
                      onPress={() => handleGenderChange("male")}
                    >
                      <S.GenderButtonText isSelected={false}>
                        {t("profile.editProfile.gender.male")}
                      </S.GenderButtonText>
                    </S.GenderButton>
                  </S.GenderContainer>
                ) : (
                  <S.GenderContainer>
                    <S.GenderButton
                      isSelected={gender === "male"}
                      onPress={() => handleGenderChange("male")}
                      isFirst
                    >
                      <S.GenderButtonText isSelected={gender === "male"}>
                        {t("profile.editProfile.gender.male")}
                      </S.GenderButtonText>
                    </S.GenderButton>
                    <S.GenderButton
                      isSelected={gender === "female"}
                      onPress={() => handleGenderChange("female")}
                    >
                      <S.GenderButtonText isSelected={gender === "female"}>
                        {t("profile.editProfile.gender.female")}
                      </S.GenderButtonText>
                    </S.GenderButton>
                  </S.GenderContainer>
                );
              }}
            />
          </S.FormField>

          <DatePickerModal
            isVisible={showDatePicker}
            onClose={() => setShowDatePicker(false)}
            onConfirm={(date) => {
              setValue("birthDate", date);
              setShowDatePicker(false);
            }}
            initialDate={control._formValues.birthDate}
          />
        </S.FormContainer>
      </S.ContentContainer>
    </S.ScrollContainer>
  );
};
