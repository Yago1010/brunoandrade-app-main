import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import { View, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { userProfileCache } from "../../services/cache/userProfileCache";
import { firestoreService } from "../../services/firebase/firestoreService";
import { useAuthState } from "../../stores/useFirebaseAuthState";

import { CardsIcon } from "./components/CardsIcon";
import { HomeIcon } from "./components/HomeIcon";
import { UserIcon } from "./components/UserIcon";
import { useTabBar } from "./hooks/useTabBar";
import * as S from "./styles";
import type { ITabBarProps } from "./types";

export const TabBar: React.FC<ITabBarProps> = ({ onTabChange }) => {
  const { handleTabPress, currentTab } = useTabBar({ onTabChange });
  const { bottom } = useSafeAreaInsets();
  const { user } = useAuthState();
  const [photoURL, setPhotoURL] = useState<string | null>(null);

  useEffect(() => {
    const loadUserPhoto = async () => {
      if (!user?.id) return;

      try {
        const cachedPhotoURL = userProfileCache.getUserPhoto(user.id);
        if (cachedPhotoURL) {
          setPhotoURL(cachedPhotoURL);
        }

        const userProfile = await firestoreService.getUserProfile(user.id);
        const photoURLToUse = userProfile?.photoURL || user?.avatar || null;

        if (photoURLToUse) {
          setPhotoURL(photoURLToUse);
          userProfileCache.saveUserPhoto(user.id, photoURLToUse);
        } else {
          userProfileCache.saveUserPhoto(user.id, null);
        }
      } catch (error) {
        //eslint-disable-next-line no-console
        console.error("Error loading user photo for tab bar:", error);
      }
    };

    loadUserPhoto();
  }, [user?.id, user?.avatar]);

  return (
    <View style={{ position: "relative" }}>
      <LinearGradient
        colors={["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.8)", "rgba(0, 0, 0, 1)"]}
        locations={[0, 0.5, 1]}
        style={{
          position: "absolute",
          bottom: "100%",
          left: 0,
          right: 0,
          height: 60,
          zIndex: 0,
        }}
        pointerEvents="none"
      />
      <S.TabBarContainer bottomInset={bottom}>
        <S.TabButton onPress={() => handleTabPress("rewards")}>
          <CardsIcon
            width={37}
            height={37}
            opacity={currentTab === "rewards" ? 1 : 0.5}
          />
        </S.TabButton>

        <S.TabButton onPress={() => handleTabPress("home")}>
          <HomeIcon width={64} opacity={currentTab === "home" ? 1 : 0.5} />
        </S.TabButton>

        <S.TabButton onPress={() => handleTabPress("profile")}>
          {photoURL ? (
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 19,
                overflow: "hidden",
                opacity: currentTab === "profile" ? 1 : 0.5,
                borderWidth: 1,
                borderColor: "#FFFFFF",
              }}
            >
              <Image
                source={{ uri: photoURL }}
                style={{ width: 38, height: 38 }}
                resizeMode="cover"
              />
            </View>
          ) : (
            <UserIcon
              width={38}
              height={38}
              opacity={currentTab === "profile" ? 1 : 0.5}
            />
          )}
        </S.TabButton>
      </S.TabBarContainer>
    </View>
  );
};
