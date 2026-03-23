import { useNavigation } from "@react-navigation/native";
import LottieView from "lottie-react-native";
import { Camera, Lightning, User } from "phosphor-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  ImageBackground,
  Image,
  TouchableOpacity,
  View,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ASSETS } from "../../../../app/constants/assets";
import { imageCache } from "../../../../services/cache/imageCache";
import { firestoreService } from "../../../../services/firebase/firestoreService";
import { userPhotoService } from "../../../../services/firebase/userPhotoService";
import { useStoreReview } from "../../../../shared/hooks";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import { TermsScreen } from "../../terms";
import { ConfirmModal } from "../components";
import { useProfile } from "../hooks";
import * as S from "../styles/profile";

import { EditProfileScreen } from "./EditProfileScreen";

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useI18n();
  const { user, setUser } = useAuthState();
  const { requestReview } = useStoreReview();
  const [photoURL, setPhotoURL] = useState<string | null>(null);
  const [cachedImageUrl, setCachedImageUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const imageLoadStartTime = useRef<number | null>(null);
  const {
    confirmModalVisible,
    confirmModalType,
    showEditProfile,
    showTerms,
    handleOpenConfirmModal,
    handleCloseConfirmModal,
    handleConfirmAction,
    handleOpenEditProfile,
    handleCloseEditProfile,
    handleOpenTerms,
    handleCloseTerms,
  } = useProfile();

  useEffect(() => {
    const loadUserPhoto = async () => {
      if (!user?.id) return;

      try {
        const userProfile = await firestoreService.getUserProfile(user.id);
        if (userProfile?.photoURL) {
          setPhotoURL(userProfile.photoURL);
          if (user && user.avatar !== userProfile.photoURL) {
            setUser({ ...user, avatar: userProfile.photoURL });
          }
        } else if (user?.avatar) {
          setPhotoURL(user.avatar);
        }
      } catch {
        //Silently fail
      }
    };

    loadUserPhoto();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  useEffect(() => {
    setCachedImageUrl(null);

    const loadCachedImage = async () => {
      if (photoURL) {
        const cachedUrl = await imageCache.getCachedImageUrl(photoURL);
        setCachedImageUrl(cachedUrl);
      } else {
        setCachedImageUrl(null);
      }
    };

    loadCachedImage();
  }, [photoURL]);

  useEffect(() => {
    const performSync = async () => {
      if (user?.id) {
        try {
          const { daySyncService } = await import(
            "../../../../services/timer/daySyncService"
          );
          await daySyncService.forceSync(user.id);
        } catch (error) {
          //Silently fail
        }
      }
    };

    const unsubscribe = navigation.addListener("focus", async () => {
      if (user?.id) {
        try {
          await performSync();
        } catch (error) {
          //Silently fail
        }
      }
    });

    const syncInterval = setInterval(() => {
      performSync();
    }, 2000);

    return () => {
      unsubscribe();
      clearInterval(syncInterval);
    };
  }, [navigation, user?.id]);

  const handleAvatarPress = async () => {
    if (!user?.id || isUploading) return;

    try {
      setIsUploading(true);
      const imageUri = await userPhotoService.pickImage();

      if (imageUri) {
        const downloadURL = await userPhotoService.uploadProfilePhoto(
          user.id,
          imageUri
        );
        setPhotoURL(downloadURL);
        if (user) {
          setUser({ ...user, avatar: downloadURL });
        }
      }
    } catch {
      //Silently fail
    } finally {
      setIsUploading(false);
    }
  };

  const handleRateApp = async () => {
    try {
      await requestReview();
    } catch {
      //Silently fail
    }
  };

  return (
    <S.BackgroundImageContainer>
      <ImageBackground
        source={require("../../../../../assets/home/background.png")}
        style={{ flex: 1, width: "100%", height: "100%" }}
        resizeMode="cover"
        imageStyle={{ opacity: 1 }}
      >
        <S.Container>
          <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
            <S.ScrollContainer showsVerticalScrollIndicator={false}>
              <S.HeaderContainer>
                <Lightning size={24} color="#FFFFFF" weight="fill" />
                <S.Title>{t("profile.header.title")}</S.Title>
              </S.HeaderContainer>

              <S.ProfileInfo>
                <TouchableOpacity
                  onPress={handleAvatarPress}
                  disabled={isUploading}
                  activeOpacity={0.7}
                  style={{ alignItems: "center" }}
                >
                  <S.AvatarContainer>
                    {photoURL ? (
                      <Image
                        source={{
                          uri: cachedImageUrl || photoURL,
                        }}
                        style={{
                          width: 100,
                          height: 100,
                          borderRadius: 50,
                        }}
                        resizeMode="cover"
                        onLoadStart={() => {
                          imageLoadStartTime.current = Date.now();
                        }}
                        onLoadEnd={() => {
                          imageLoadStartTime.current = null;
                        }}
                      />
                    ) : (
                      <S.AvatarPlaceholder>
                        <User size={40} color="#FFFFFF" weight="fill" />
                      </S.AvatarPlaceholder>
                    )}
                    <View
                      style={{
                        position: "absolute",
                        bottom: 0,
                        right: 0,
                        width: 32,
                        height: 32,
                        borderRadius: 16,
                        backgroundColor: "#FFFFFF",
                        justifyContent: "center",
                        alignItems: "center",
                        borderWidth: 2,
                        borderColor: "#000000",
                      }}
                    >
                      <Camera size={18} color="#000000" weight="fill" />
                    </View>
                    {isUploading && (
                      <View
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          backgroundColor: "rgba(0, 0, 0, 0.7)",
                          borderRadius: 50,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <LottieView
                          source={ASSETS.animation.bat}
                          autoPlay
                          loop
                          style={{ width: 60, height: 60 }}
                        />
                      </View>
                    )}
                  </S.AvatarContainer>
                  <Text
                    style={{
                      marginTop: 8,
                      fontSize: 12,
                      color: "#FFFFFF",
                      opacity: 0.7,
                      fontFamily: "Avenir Next",
                      fontWeight: "400",
                    }}
                  >
                    {t("profile.avatar.tapToChange") ||
                      "Toque para alterar foto"}
                  </Text>
                </TouchableOpacity>
              </S.ProfileInfo>

              <S.MenuContainer>
                <S.MenuButton onPress={handleOpenEditProfile}>
                  <S.MenuButtonText>
                    {t("profile.menu.manageProfile")}
                  </S.MenuButtonText>
                </S.MenuButton>

                <S.MenuButton onPress={handleRateApp}>
                  <S.MenuButtonText>
                    {t("profile.menu.rateApp")}
                  </S.MenuButtonText>
                </S.MenuButton>

                <S.MenuButton onPress={handleOpenTerms}>
                  <S.MenuButtonText>
                    {t("profile.menu.support")}
                  </S.MenuButtonText>
                </S.MenuButton>

                <S.DangerMenuButton
                  onPress={() => handleOpenConfirmModal("logout")}
                >
                  <S.DangerMenuButtonText>
                    {t("profile.menu.logout")}
                  </S.DangerMenuButtonText>
                </S.DangerMenuButton>
              </S.MenuContainer>
            </S.ScrollContainer>
          </SafeAreaView>

          <ConfirmModal
            isVisible={confirmModalVisible}
            actionType={confirmModalType}
            onConfirm={handleConfirmAction}
            onCancel={handleCloseConfirmModal}
          />

          {showEditProfile && (
            <S.EditProfileContainer pointerEvents="box-none">
              <EditProfileScreen onClose={handleCloseEditProfile} />
            </S.EditProfileContainer>
          )}

          {showTerms && (
            <S.EditProfileContainer>
              <TermsScreen onClose={handleCloseTerms} />
            </S.EditProfileContainer>
          )}
        </S.Container>
      </ImageBackground>
    </S.BackgroundImageContainer>
  );
};
