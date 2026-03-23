import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system";
import * as Haptics from "expo-haptics";
import * as MediaLibrary from "expo-media-library";
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  Dimensions,
  Pressable,
  Alert,
  Animated,
  Easing,
} from "react-native";
import styled from "styled-components";

import type { IQuizWallpaperSelectProps } from "../types/components";

const WallpaperContainer = styled(View)`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding-top: 0px;
  padding-bottom: 20px;
  z-index: 10;
`;

const TopContentContainer = styled(View)`
  align-items: center;
  width: 100%;
  padding-horizontal: 24px;
  z-index: 10;
`;

const WallpaperTitle = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.56px;
  text-align: center;
  z-index: 10;
`;

const CarouselContainer = styled(View)`
  flex: 1;
  width: 100%;
  justify-content: center;
  align-items: center;
  z-index: 10;
`;

const WallpaperImageContainer = styled(View)<{ isSelected: boolean }>`
  align-items: center;
  justify-content: center;
  margin-horizontal: 12px;
  ${({ isSelected }) =>
    isSelected
      ? `
    shadow-color: #ffffff;
    shadow-offset: 0px 0px;
    shadow-opacity: 0.3;
    shadow-radius: 30px;
    elevation: 15;
  `
      : ""}
`;

const WallpaperImage = styled(Image)`
  width: 260px;
  height: 80%;
  border-radius: 25px;
`;

const BottomContainer = styled(View)`
  align-items: center;
  width: 100%;
  padding-horizontal: 24px;
  z-index: 10;
`;

const SaveButton = styled(Pressable)`
  background-color: #ffffff;
  border-radius: 7px;
  border: 2px solid #424242;
  padding-vertical: 16px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 45px;
  z-index: 10;
`;

const SaveButtonText = styled(Text)`
  color: #000000;
  font-family: AvenirNext-DemiBold;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0px;
  text-align: center;
  z-index: 10;
`;

const WALLPAPERS = [
  require("../../../../../assets/wallpapers/one.png"),
  require("../../../../../assets/wallpapers/two.png"),
  require("../../../../../assets/wallpapers/three.png"),
  require("../../../../../assets/wallpapers/four.png"),
  require("../../../../../assets/wallpapers/five.png"),
  require("../../../../../assets/wallpapers/six.png"),
  require("../../../../../assets/wallpapers/seven.png"),
  require("../../../../../assets/wallpapers/eight.png"),
  require("../../../../../assets/wallpapers/nine.png"),
];

export const QuizWallpaperSelect: React.FC<IQuizWallpaperSelectProps> = ({
  title,
  subtitle,
  buttonText,
  onButtonPress,
  onWallpaperSelect,
  selectedWallpaper,
}) => {
  const [currentIndex, setCurrentIndex] = useState(selectedWallpaper || 0);
  const scrollViewRef = useRef<ScrollView>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const { width: screenWidth } = Dimensions.get("window");

  const IMAGE_WIDTH = 260;
  const GAP = 24;
  const ITEM_WIDTH = IMAGE_WIDTH + GAP;
  const CENTER_OFFSET = (screenWidth - IMAGE_WIDTH) / 2;

  useEffect(() => {
    if (scrollViewRef.current) {
      const scrollPosition = currentIndex * ITEM_WIDTH;
      scrollX.setValue(scrollPosition);
      scrollViewRef.current.scrollTo({
        x: scrollPosition,
        animated: false,
      });
    }
  }, [ITEM_WIDTH, currentIndex, scrollX]);

  const handleMomentumScrollEnd = (event: {
    nativeEvent: { contentOffset: { x: number } };
  }) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / ITEM_WIDTH);
    const clampedIndex = Math.max(0, Math.min(index, WALLPAPERS.length - 1));

    if (clampedIndex !== currentIndex) {
      setCurrentIndex(clampedIndex);
      onWallpaperSelect(clampedIndex.toString());
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    const targetPosition = clampedIndex * ITEM_WIDTH;
    const currentPosition = offsetX;

    if (Math.abs(targetPosition - currentPosition) > 1) {
      scrollX.setValue(currentPosition);

      const listener = scrollX.addListener(({ value }) => {
        scrollViewRef.current?.scrollTo({
          x: value,
          animated: false,
        });
      });

      Animated.timing(scrollX, {
        toValue: targetPosition,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start(() => {
        scrollX.removeListener(listener);
        scrollViewRef.current?.scrollTo({
          x: targetPosition,
          animated: false,
        });
      });
    }
  };

  const handleSaveAndContinue = async () => {
    try {
      const { status, canAskAgain } = await MediaLibrary.getPermissionsAsync();

      if (status !== "granted") {
        if (!canAskAgain) {
          Alert.alert(
            "Permissão negada",
            "Para salvar wallpapers, você precisa permitir o acesso à galeria nas configurações do dispositivo.",
            [
              { text: "Cancelar", style: "cancel" },
              {
                text: "Abrir Configurações",
                onPress: () => {
                  MediaLibrary.requestPermissionsAsync();
                },
              },
            ]
          );
          return;
        }

        const { status: newStatus } =
          await MediaLibrary.requestPermissionsAsync();
        if (newStatus !== "granted") {
          Alert.alert(
            "Permissão necessária",
            "Precisamos de permissão para salvar o wallpaper na sua galeria.",
            [{ text: "OK" }]
          );
          return;
        }
      }

      let wallpaperUri: string | null = null;
      let finalUri: string | null = null;

      try {
        const wallpaperAsset = Asset.fromModule(WALLPAPERS[currentIndex]);

        if (!wallpaperAsset.downloaded) {
          await wallpaperAsset.downloadAsync();
        }

        wallpaperUri = wallpaperAsset.localUri || wallpaperAsset.uri || null;
      } catch {
      }

      if (!wallpaperUri) {
        try {
          const assetSource = Image.resolveAssetSource(
            WALLPAPERS[currentIndex]
          );
          if (assetSource && assetSource.uri) {
            wallpaperUri = assetSource.uri;
          }
        } catch {
          //Silently fail
        }
      }

      if (!wallpaperUri) {
        throw new Error("Não foi possível obter o URI do wallpaper");
      }

      const fileUri = `${FileSystem.documentDirectory}wallpaper_${currentIndex}_${Date.now()}.png`;

      try {
        const downloadResult = await FileSystem.downloadAsync(
          wallpaperUri,
          fileUri
        );

        if (!downloadResult || !downloadResult.uri) {
          throw new Error("Download result is null or missing URI");
        }

        finalUri = downloadResult.uri;
      } catch {
        if (wallpaperUri.startsWith("file://")) {
          const localPath = wallpaperUri.replace("file://", "");
          const fileInfo = await FileSystem.getInfoAsync(localPath);

          if (fileInfo.exists) {
            const fileContent = await FileSystem.readAsStringAsync(localPath, {
              encoding: FileSystem.EncodingType.Base64,
            });

            await FileSystem.writeAsStringAsync(fileUri, fileContent, {
              encoding: FileSystem.EncodingType.Base64,
            });

            finalUri = fileUri;
          } else {
            throw new Error("Source file does not exist");
          }
        } else {
          throw downloadError;
        }
      }

      if (!finalUri) {
        throw new Error(
          "Não foi possível criar o arquivo temporário do wallpaper"
        );
      }

      const fileInfo = await FileSystem.getInfoAsync(finalUri);
      if (!fileInfo.exists) {
        throw new Error("Arquivo não foi criado corretamente");
      }

      const asset = await MediaLibrary.createAssetAsync(finalUri);

      if (!asset) {
        throw new Error("Falha ao criar asset na galeria");
      }

      try {
        await FileSystem.deleteAsync(finalUri, { idempotent: true });
      } catch {
        //Silently fail
      }

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      onButtonPress();
    } catch (error: any) {
      //eslint-disable-next-line no-console
      console.error("❌ [QuizWallpaperSelect] Error saving wallpaper:", error);

      const errorMessage =
        error?.message ||
        "Não foi possível salvar o wallpaper. Tente novamente.";

      Alert.alert("Erro", errorMessage, [{ text: "OK" }]);
    }
  };

  return (
    <WallpaperContainer>
      <TopContentContainer>
        <WallpaperTitle>{title}</WallpaperTitle>
      </TopContentContainer>

      <CarouselContainer>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled={false}
          snapToInterval={ITEM_WIDTH}
          snapToAlignment="center"
          decelerationRate="normal"
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          scrollEventThrottle={16}
          style={{
            width: screenWidth,
          }}
          contentContainerStyle={{
            paddingLeft: CENTER_OFFSET,
            paddingRight: CENTER_OFFSET,
          }}
        >
          {WALLPAPERS.map((wallpaper, index) => (
            <WallpaperImageContainer
              key={`wallpaper-${index}`}
              isSelected={index === currentIndex}
            >
              <WallpaperImage source={wallpaper} resizeMode="cover" />
            </WallpaperImageContainer>
          ))}
        </ScrollView>
      </CarouselContainer>

      <BottomContainer>
        <SaveButton
          onPress={handleSaveAndContinue}
          android_disableSound={true}
          delayLongPress={3000}
          unstable_pressDelay={0}
        >
          <SaveButtonText>{buttonText}</SaveButtonText>
        </SaveButton>
      </BottomContainer>
    </WallpaperContainer>
  );
};
