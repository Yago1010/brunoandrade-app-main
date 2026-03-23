import { Ionicons } from "@expo/vector-icons";
import LottieView from "lottie-react-native";
import { Camera, User } from "phosphor-react-native";
import React, { useState, useEffect } from "react";
import {
  ImageBackground,
  Image,
  TouchableOpacity,
  View,
  Text,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from "react-native-reanimated";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { ASSETS } from "../../../../app/constants/assets";
import { firestoreService } from "../../../../services/firebase/firestoreService";
import { userPhotoService } from "../../../../services/firebase/userPhotoService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import * as S from "../styles/EditProfileScreen";

interface IEditProfileScreenProps {
  onClose: () => void;
}

export const EditProfileScreen: React.FC<IEditProfileScreenProps> = ({
  onClose,
}) => {
  const { top } = useSafeAreaInsets();
  const { t } = useI18n();
  const { user, setUser } = useAuthState();
  const [gender, setGender] = useState<string>("male");
  const [photoURL, setPhotoURL] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      if (user?.id) {
        try {
          const userData = await firestoreService.getUserProfile(user.id);
          if (userData?.quizData?.responses?.gender) {
            const fetchedGender = userData.quizData.responses.gender;
            setGender(fetchedGender);
          }
          if (userData?.photoURL) {
            setPhotoURL(userData.photoURL);
            if (user && user.avatar !== userData.photoURL) {
              setUser({ ...user, avatar: userData.photoURL });
            }
          } else if (user?.avatar) {
            setPhotoURL(user.avatar);
          }
        } catch {}
      }
    };

    fetchUserData();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const handleGenderChange = async (newGender: string) => {
    setGender(newGender);
  };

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
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("Error uploading photo:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const translateX = useSharedValue(0);
  const SWIPE_THRESHOLD = 100;

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationX > 0) {
        translateX.value = e.translationX;
      }
    })
    .onEnd((e) => {
      if (e.translationX > SWIPE_THRESHOLD) {
        translateX.value = withSpring(1000, {}, () => {
          runOnJS(onClose)();
          translateX.value = 0;
        });
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const handleBack = () => {
    onClose();
  };

  const handleDeleteAccount = () => {
    onClose();
  };

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        style={[
          {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          },
          animatedStyle,
        ]}
      >
        <S.BackgroundImageContainer>
          <ImageBackground
            source={require("../../../../../assets/home/background.png")}
            style={{ flex: 1, width: "100%", height: "100%" }}
            resizeMode="cover"
            imageStyle={{ opacity: 1 }}
          >
            <S.Container>
              <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
                {/*Header with back button*/}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingHorizontal: 24,
                    paddingTop: top + 16,
                    paddingBottom: 16,
                  }}
                >
                  <TouchableOpacity
                    style={{
                      width: 20,
                      height: 20,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                    onPress={handleBack}
                  >
                    <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                  <View style={{ flex: 1, alignItems: "center" }}>
                    <S.Title>{t("profile.header.title")}</S.Title>
                  </View>
                  <View style={{ width: 20 }} />
                </View>

                <S.ScrollContainer showsVerticalScrollIndicator={false}>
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
                            source={{ uri: photoURL }}
                            style={{
                              width: 100,
                              height: 100,
                              borderRadius: 50,
                            }}
                            resizeMode="cover"
                          />
                        ) : (
                          <S.AvatarPlaceholder>
                            <User size={40} color="#FFFFFF" weight="fill" />
                          </S.AvatarPlaceholder>
                        )}
                        {/*Camera Icon Overlay */}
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

                  <S.FormContainer>
                    <S.FieldContainer>
                      <S.FieldIcon>
                        <User size={20} color="#FFFFFF" weight="regular" />
                      </S.FieldIcon>
                      <S.FieldText>
                        {user?.name || t("profile.header.defaultUserName")}
                      </S.FieldText>
                    </S.FieldContainer>

                    <S.FieldContainer>
                      <S.FieldIcon>
                        <User size={20} color="#FFFFFF" weight="regular" />
                      </S.FieldIcon>
                      <S.FieldText>
                        {user?.email || t("profile.header.defaultEmail")}
                      </S.FieldText>
                    </S.FieldContainer>

                    {gender === "other" ? (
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
                    )}

                    <S.DeleteButton
                      onPress={handleDeleteAccount}
                      style={{ marginTop: 64 }}
                    >
                      <S.DeleteButtonText>
                        {t("profile.editProfile.deleteAccount")}
                      </S.DeleteButtonText>
                    </S.DeleteButton>
                  </S.FormContainer>
                </S.ScrollContainer>
              </SafeAreaView>
            </S.Container>
          </ImageBackground>
        </S.BackgroundImageContainer>
      </Animated.View>
    </GestureDetector>
  );
};
