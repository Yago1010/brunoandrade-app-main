import { Ionicons } from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
  Image,
  ImageBackground,
  ScrollView,
  type ImageStyle,
  type StyleProp,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

import { ASSETS } from "../../../../app/constants/assets";
import { storage } from "../../../../app/config/mmkv";
import { imageCache } from "../../../../services/cache/imageCache";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const IS_COMPACT_HEIGHT = SCREEN_HEIGHT < 780;
const STORAGE_KEY = "hasSeenTaskIntro";

/** Mesmo traçado do `NonAuthHeader` do quiz (seta branca). */
const QUIZ_BACK_ARROW_PATH =
  "M0.287705 8.30069L6.78814 1.80011C6.9737 1.61455 7.22101 1.5127 7.48472 1.5127C7.74872 1.5127 7.99589 1.61469 8.18145 1.80011L8.77164 2.39044C8.95705 2.57571 9.0592 2.82317 9.0592 3.08702C9.0592 3.35073 8.95705 3.60653 8.77164 3.7918L4.97938 7.5924H17.0276C17.5708 7.5924 18 8.01767 18 8.56103V9.39561C18 9.93897 17.5708 10.4071 17.0276 10.4071H4.93635L8.77149 14.2289C8.9569 14.4145 9.05905 14.6552 9.05905 14.9191C9.05905 15.1826 8.9569 15.4269 8.77149 15.6123L8.1813 16.2007C7.99574 16.3863 7.74857 16.4874 7.48457 16.4874C7.22087 16.4874 6.97355 16.385 6.78799 16.1994L0.287559 9.69897C0.101561 9.51283 -0.000730663 9.26434 1.0381e-06 9.0002C-0.000584323 8.73517 0.101561 8.48654 0.287705 8.30069Z";

const QuizBackButton: React.FC<{ onPress: () => void }> = ({ onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={styles.quizBackHit}
    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
    accessibilityRole="button"
    accessibilityLabel="Voltar"
  >
    <Svg width={22} height={22} viewBox="0 0 18 18" fill="none">
      <Path d={QUIZ_BACK_ARROW_PATH} fill="#FFFFFF" />
    </Svg>
  </TouchableOpacity>
);

const TOTAL_PAGES = 3;

const MARKETPLACE_ITEMS = [
  {
    title: "Grupo Networking",
    subtitle: "Participe do grupo Wayne.",
    price: "$2.8M",
    imageUrl:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=85",
  },
  {
    title: "Anti-procrastinação: O Ritual",
    price: "Compre por $1.2M",
    imageUrl:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=85",
  },
  {
    title: "Produtividade de um Bruce Wayne",
    price: "Compre por $2.2M",
    imageUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=85",
  },
];

/**
 * Arte para a tela 3 (prévia “Dia 1”). URLs públicas Unsplash — podes substituir
 * por links do vosso CDN ou outras imagens com licença adequada.
 */
const P1_MAIN_PAINTING = require("../../../../../assets/imagens-complementares/Frame 55.png");
const P2_MAIN_PAINTING = require("../../../../../assets/imagens-complementares/Frame 55-1.png");
const P3_COLLECTION_THUMBS = [
  require("../../../../../assets/imagens-complementares/Frame 56.png"),
  require("../../../../../assets/imagens-complementares/Frame 57.png"),
  require("../../../../../assets/imagens-complementares/Frame 58.png"),
  require("../../../../../assets/imagens-complementares/Frame 59.png"),
];

const OnboardingCachedImage: React.FC<{
  uri: string;
  style: StyleProp<ImageStyle>;
  resizeMode?: "cover" | "contain" | "stretch" | "center";
}> = ({ uri, style, resizeMode = "cover" }) => {
  const [resolved, setResolved] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const u = await imageCache.getCachedImageUrl(uri);
        if (!cancelled) {
          setResolved(u || uri);
        }
      } catch {
        if (!cancelled) {
          setResolved(uri);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [uri]);

  return (
    <Image
      source={{ uri: resolved || uri }}
      style={style}
      resizeMode={resizeMode}
    />
  );
};

export const PostPurchaseOnboarding: React.FC = () => {
  const { top, bottom } = useSafeAreaInsets();
  const navigation = useNavigation();
  const [currentPage, setCurrentPage] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: currentPage / (TOTAL_PAGES - 1),
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [currentPage, progressAnim]);

  const animateTransition = useCallback(
    (nextPage: number) => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -50,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setCurrentPage(nextPage);
        slideAnim.setValue(50);
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();
      });
    },
    [fadeAnim, slideAnim]
  );

  const handleNext = useCallback(() => {
    if (currentPage < TOTAL_PAGES - 1) {
      animateTransition(currentPage + 1);
    } else {
      try {
        storage.set(STORAGE_KEY, true);
      } catch {
        // MMKV write failed, continue anyway
      }
      navigation.goBack();
    }
  }, [currentPage, animateTransition, navigation]);

  const handleBack = useCallback(() => {
    if (currentPage > 0) {
      animateTransition(currentPage - 1);
    }
  }, [currentPage, animateTransition]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const renderPage1 = () => (
    <View style={styles.pageContainer}>
      <Text style={styles.obP3Headline}>A cada dia completado</Text>
      <Text style={styles.obP3Subline}>Você ganha uma pintura</Text>

      <View style={styles.obPaintingShowcase}>
        <View style={styles.obPaintingFrame}>
          <Image source={P1_MAIN_PAINTING} style={styles.obP1PaintingImage} />
        </View>
      </View>

      <View style={styles.obSimpleBulletList}>
        <Text style={styles.obSimpleBulletText}>• Complete todas as tarefas do dia</Text>
        <Text style={styles.obSimpleBulletText}>• Desbloqueie uma pintura exclusiva</Text>
        <Text style={styles.obSimpleBulletText}>• Monte a sua coleção de conquistas</Text>
      </View>

      <View style={styles.obCollectionRow4}>
        {P3_COLLECTION_THUMBS.map((thumbImage, i) => (
          <View key={i} style={styles.obCollectionSlot}>
            <View style={styles.obCollectionFilled}>
              <Image source={thumbImage} style={styles.obCollectionThumbImage} />
            </View>
            <Text style={styles.obCollectionDay}>Dia {i + 1}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderPage2 = () => (
    <ScrollView
      style={styles.pageScroll}
      contentContainerStyle={styles.pageScrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.pageContainer}>
      <Text style={styles.obP3Headline}>Cada pintura te ensina algo{"\n"}sobre a vida.</Text>
      <View style={styles.obP2PaintingWrap}>
        <Image source={P2_MAIN_PAINTING} style={styles.obP2PaintingImage} />
      </View>
      <Text style={styles.obP2PaintingTitle}>Miguel e demônio</Text>
      <Text style={styles.obP2Paragraph}>
        O mal já foi vencido, mas não desapareceu...{"\n"}
        O diabo não domina a cena. Ele está debaixo, fragmentado, reduzido a
        chifre e asa.
      </Text>
      <Text style={styles.obP2Paragraph}>Isso passa a sensação de que:</Text>
      <View style={styles.obP2Bullets}>
        <Text style={styles.obP2Bullet}>• o mal existe,</Text>
        <Text style={styles.obP2Bullet}>• já foi enfrentado,</Text>
        <Text style={styles.obP2Bullet}>
          • mas ainda deixa "rastro" e tenta agarrar o herói.
        </Text>
      </View>
      <View style={styles.obP2LockWrap}>
        <Ionicons name="lock-closed" size={46} color="#FFFFFF" />
      </View>
      <Text style={styles.obP2BottomCopy}>
        Vencer um vício ou construir um hábito não é surtar contra si mesmo, mas
        agir com firmeza e serenidade.
      </Text>
      <Text style={styles.obP2BottomCopy}>
        todo dia você é Miguel, e seu hábito ruim é o diabo aos seus pés
      </Text>
      </View>
    </ScrollView>
  );

  const renderPage3 = () => (
    <ScrollView
      style={styles.pageScroll}
      contentContainerStyle={styles.pageScrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.pageContainer, styles.page3Container]}>
        <Text style={styles.obP4Headline}>
          E pode trocar essa pintura{"\n"}por prêmios
        </Text>
        <View style={styles.obMarketHeroCard}>
          <OnboardingCachedImage
            uri={MARKETPLACE_ITEMS[0].imageUrl}
            style={styles.obMarketHeroImage}
          />
          <View style={styles.obMarketHeroOverlay} />
          <View style={styles.obMarketHeroRow}>
            <View style={styles.obMarketHeroTextCol}>
              <Text style={styles.obMarketHeroTitle}>
                {MARKETPLACE_ITEMS[0].title}
              </Text>
              <Text style={styles.obMarketHeroSubtitle}>
                {MARKETPLACE_ITEMS[0].subtitle}
              </Text>
              <View style={styles.obMarketHeroSpacer} />
              <View style={styles.obMarketPricePill}>
                <Text style={styles.obMarketPriceText}>
                  {MARKETPLACE_ITEMS[0].price}
                </Text>
              </View>
            </View>
            <View style={styles.obMarketHeroWhatsappWrap}>
              <View style={styles.obMarketHeroWhatsappCircle}>
                <Ionicons name="call" size={22} color="#0D1015" />
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.obMarketSectionTitle}>Desenvolvimento pessoal</Text>

        <View style={styles.obMarketMiniRow}>
          {MARKETPLACE_ITEMS.slice(1).map((item) => (
            <View key={item.title} style={styles.obMarketMiniCard}>
              <OnboardingCachedImage
                uri={item.imageUrl}
                style={styles.obMarketMiniImage}
              />
              <View style={styles.obMarketMiniOverlay} />
              <View style={styles.obMarketMiniTextBlock}>
                <Text style={styles.obMarketMiniTitle}>{item.title}</Text>
                <Text style={styles.obMarketMiniPrice}>{item.price}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );

  const pages = [renderPage1, renderPage2, renderPage3];
  const buttonLabel = currentPage === TOTAL_PAGES - 1 ? "Começar" : "Continuar";

  return (
    <View style={styles.container}>
      <ImageBackground
        source={ASSETS.prePaywall.background}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.backgroundOverlay} />
        <View style={[styles.innerRoot, { paddingTop: top }]}>
          <View style={styles.header}>
            <QuizBackButton
              onPress={() => {
                if (currentPage > 0) {
                  handleBack();
                } else {
                  navigation.goBack();
                }
              }}
            />

            <View style={styles.progressBarContainer}>
              <View style={styles.progressBarTrack}>
                <Animated.View
                  style={[styles.progressBarFill, { width: progressWidth }]}
                />
              </View>
            </View>

            <View style={styles.pageIndicator}>
              <Text style={styles.pageIndicatorText}>
                {currentPage + 1}/{TOTAL_PAGES}
              </Text>
            </View>
          </View>

          <View style={styles.content}>
            <Animated.View
              style={[
                styles.pageAnimatedWrap,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              {pages[currentPage]()}
            </Animated.View>
          </View>

          <View style={[styles.footer, { paddingBottom: bottom + 16 }]}>
            <TouchableOpacity
              onPress={handleNext}
              activeOpacity={0.8}
              style={styles.buttonWrapper}
            >
              <View
                style={styles.buttonGradient}
              >
                <Text style={[styles.buttonText, styles.buttonTextPrimaryDark]}>
                  {buttonLabel}
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.dotsContainer}>
              {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
                <View
                  key={i}
                  style={[styles.dot, i === currentPage && styles.dotActive]}
                />
              ))}
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  backgroundOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  innerRoot: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: IS_COMPACT_HEIGHT ? 8 : 12,
    gap: 12,
  },
  quizBackHit: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  progressBarContainer: {
    flex: 1,
    height: 8,
    justifyContent: "center",
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: "#202020",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
  },
  pageIndicator: {
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333333",
  },
  pageIndicatorText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 12,
    color: "#838485",
  },
  content: {
    flex: 1,
    minHeight: 0,
  },
  pageAnimatedWrap: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  buttonWrapper: {
    borderRadius: 8,
    overflow: "hidden",
  },
  /** Igual ao botão “Continuar” do quiz: branco, texto preto, borda #424242 */
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 8,
    minHeight: IS_COMPACT_HEIGHT ? 42 : 48,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#424242",
    borderRadius: 8,
  },
  buttonGradientDisabled: {
    backgroundColor: "rgba(255,255,255,0.38)",
    borderColor: "#424242",
  },
  buttonText: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 16,
    color: "#000000",
  },
  buttonTextPrimaryDark: {
    color: "#000000",
  },
  buttonTextDisabled: {
    color: "rgba(0,0,0,0.4)",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 2,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  dotActive: {
    backgroundColor: "#FFFFFF",
    width: 24,
  },

  pageContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    alignItems: "center",
    paddingTop: IS_COMPACT_HEIGHT ? 8 : 18,
  },
  pageScroll: {
    flex: 1,
    width: "100%",
  },
  pageScrollContent: {
    flexGrow: 1,
    paddingBottom: 16,
  },
  obIntroSubline: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 14,
    color: "#CCCCCC",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  dayOptionsContainer: {
    width: "100%",
    gap: 12,
    marginBottom: 20,
  },
  dayOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 7,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#333333",
  },
  dayOptionSelected: {
    borderColor: "#FFFFFF",
    backgroundColor: "#252525",
  },
  dayOptionIcon: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#2A2A2A",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  dayOptionIconSelected: {
    backgroundColor: "#EB483F",
  },
  dayOptionLabel: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 17,
    color: "#FFFFFF",
    flex: 1,
  },
  dayOptionLabelSelected: {
    color: "#FFFFFF",
  },
  dayOptionCheck: {
    marginLeft: 8,
  },

  // Telas 2–4: UI alinhada à home (#000, cards #1A1A1A, tipografia)
  obProtocolBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
    marginBottom: 18,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "#333333",
  },
  obProtocolBadgeText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 12,
    letterSpacing: 1.2,
    color: "#FFFFFF",
  },
  obHeadline: {
    fontFamily: "AtkinsonHyperlegible_700Bold",
    fontWeight: "700",
    fontSize: 34,
    letterSpacing: -1.4,
    lineHeight: 40,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 4,
  },
  obHeadlineAccent: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 18,
    color: "#EB483F",
    textAlign: "center",
    marginBottom: 18,
  },
  obTaskList: {
    width: "100%",
    flex: 1,
  },
  obTaskListContent: {
    gap: 12,
    paddingBottom: 12,
  },
  obTaskLoadingWrap: {
    paddingVertical: 32,
    alignItems: "center",
    gap: 12,
  },
  obTaskLoadingText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 14,
    color: "#838485",
  },
  obTaskCard: {
    flexDirection: "row",
    alignItems: "stretch",
    backgroundColor: "#1A1A1A",
    borderRadius: 7,
    overflow: "hidden",
    minHeight: 100,
  },
  obTaskAccentBar: {
    width: 4,
  },
  obTaskCardInner: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    justifyContent: "center",
  },
  obTaskTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  obTaskThumb: {
    width: 76,
    height: 76,
    borderRadius: 7,
    backgroundColor: "#2A2A2A",
  },
  obTaskThumbPlaceholder: {
    width: 76,
    height: 76,
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
  },
  obTaskMainCol: {
    flex: 1,
    minWidth: 0,
  },
  obTaskTimePill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#EB483F80",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    gap: 4,
    marginBottom: 10,
  },
  obTaskTimePillText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 12,
    color: "#FFFFFF",
  },
  obTaskRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  obTaskIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  obTaskTextCol: {
    flex: 1,
    minWidth: 0,
  },
  obTaskTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 17,
    color: "#FFFFFF",
    marginBottom: 2,
  },
  obTaskSubtitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 13,
    color: "#CCCCCC",
    lineHeight: 18,
  },
  obDisciplineCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333333",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
    marginTop: 8,
    width: "100%",
  },
  obDisciplineIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "rgba(235, 72, 63, 0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  obDisciplineText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 13,
    color: "#CCCCCC",
    flex: 1,
    lineHeight: 18,
  },

  obP3Badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
    marginBottom: 14,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "#333333",
  },
  obP3BadgeText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 12,
    letterSpacing: 1.2,
    color: "#FFFFFF",
  },
  obP3Headline: {
    fontFamily: "AtkinsonHyperlegible_700Bold",
    fontWeight: "700",
    fontSize: 20,
    letterSpacing: -1.2,
    lineHeight: 24,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: IS_COMPACT_HEIGHT ? 4 : 8,
  },
  obP3Subline: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 18,
    color: "#CCCCCC",
    textAlign: "center",
    marginBottom: IS_COMPACT_HEIGHT ? 14 : 22,
  },
  obP3Emph: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    color: "#FFFFFF",
  },
  obPaintingShowcase: {
    alignItems: "center",
    justifyContent: "center",
    height: IS_COMPACT_HEIGHT ? 214 : 252,
    width: "100%",
    marginBottom: IS_COMPACT_HEIGHT ? 14 : 22,
  },
  obPaintingGlow: {
    position: "absolute",
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: "#EB483F",
  },
  obPaintingFrame: {
    width: IS_COMPACT_HEIGHT ? 148 : 168,
    height: IS_COMPACT_HEIGHT ? 200 : 228,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#1A1A1A",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.9)",
    transform: [{ rotate: "-6deg" }],
    ...Platform.select({
      ios: {
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
      },
      android: { elevation: 10 },
    }),
  },
  obP1PaintingImage: {
    width: "100%",
    height: "100%",
  },
  obPaintingCanvas: {
    flex: 1,
    position: "relative",
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    overflow: "hidden",
  },
  obPaintingImageBottomScrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "42%",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  obPaintingInner: {
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingBottom: 14,
    zIndex: 1,
  },
  obPaintingDayLabel: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 16,
    color: "#FFFFFF",
    letterSpacing: 2,
  },
  obPaintingHint: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
  },
  obPaintingBorder: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 1,
    borderColor: "#333333",
    borderRadius: 7,
  },
  obInfoList: {
    width: "100%",
    gap: 12,
    marginBottom: 18,
  },
  obSimpleBulletList: {
    width: "100%",
    marginBottom: IS_COMPACT_HEIGHT ? 14 : 22,
    gap: IS_COMPACT_HEIGHT ? 4 : 8,
    paddingHorizontal: 10,
  },
  obSimpleBulletText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: IS_COMPACT_HEIGHT ? 15 : 17,
    color: "#E9E9E9",
    lineHeight: 25,
  },
  obInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  obInfoDotGreen: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
  },
  obInfoDotBlue: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#0084FF",
    justifyContent: "center",
    alignItems: "center",
  },
  obInfoDotGold: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#FFB300",
    justifyContent: "center",
    alignItems: "center",
  },
  obInfoText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 14,
    color: "#CCCCCC",
    flex: 1,
    lineHeight: 20,
  },
  obCollectionRow: {
    flexDirection: "row",
    flexWrap: "nowrap",
    gap: 6,
    width: "100%",
    justifyContent: "space-between",
    paddingHorizontal: 0,
  },
  obCollectionSlot: {
    alignItems: "center",
    gap: 6,
    width: (SCREEN_WIDTH - 40 - 18) / 4,
    maxWidth: 72,
  },
  obCollectionFilled: {
    width: "100%",
    aspectRatio: 0.75,
    maxHeight: 68,
    borderRadius: 10,
    backgroundColor: "#2A2A2A",
    overflow: "hidden",
    position: "relative",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
  },
  obCollectionThumbImage: {
    width: "100%",
    height: "100%",
  },
  obCollectionDay: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 12,
    color: "#F1F1F1",
  },
  obCollectionRow4: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    gap: 6,
  },
  obP2PaintingWrap: {
    width: 108,
    height: 146,
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#D4D4D4",
    marginTop: 8,
    marginBottom: 16,
  },
  obP2PaintingImage: {
    width: "100%",
    height: "100%",
  },
  obP2PaintingTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 22,
    color: "#FFFFFF",
    marginBottom: 12,
  },
  obP2Paragraph: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 14,
    lineHeight: 20,
    color: "rgba(255,255,255,0.6)",
    textAlign: "center",
    marginBottom: 12,
  },
  obP2Bullets: {
    width: "100%",
    paddingHorizontal: 18,
    gap: 4,
    marginBottom: 9,
  },
  obP2Bullet: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 14,
    lineHeight: 20,
    color: "rgba(255,255,255,0.4)",
  },
  obP2LockWrap: {
    marginBottom: 8,
    opacity: 0.92,
  },
  obP2BottomCopy: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 13,
    lineHeight: 18,
    color: "rgba(255,255,255,0.32)",
    textAlign: "center",
    marginBottom: 4,
  },
  page3Container: {
    alignSelf: "stretch",
    width: "100%",
  },
  obMarketHeroCard: {
    width: "100%",
    height: IS_COMPACT_HEIGHT ? 132 : 152,
    borderRadius: 14,
    overflow: "hidden",
    marginTop: 8,
    marginBottom: 20,
  },
  obMarketHeroImage: {
    ...StyleSheet.absoluteFillObject,
  },
  obMarketHeroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10, 22, 48, 0.78)",
  },
  obMarketHeroRow: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
    alignItems: "stretch",
    paddingHorizontal: 16,
    paddingVertical: 14,
    zIndex: 1,
  },
  obMarketHeroTextCol: {
    flex: 1,
    minWidth: 0,
    justifyContent: "flex-start",
  },
  obMarketHeroSpacer: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 6,
  },
  obMarketHeroTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 17,
    color: "#FFFFFF",
    lineHeight: 22,
  },
  obMarketHeroSubtitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 13,
    color: "rgba(255,255,255,0.72)",
    marginTop: 2,
  },
  obMarketPricePill: {
    alignSelf: "flex-start",
    backgroundColor: "#D1D4DA",
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 5,
  },
  obMarketPriceText: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 17,
    color: "#000000",
  },
  obMarketHeroWhatsappWrap: {
    justifyContent: "center",
    paddingLeft: 8,
  },
  obMarketHeroWhatsappCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: { elevation: 4 },
    }),
  },
  obMarketSectionTitle: {
    width: "100%",
    fontFamily: "Avenir Next",
    fontWeight: "500",
    fontSize: 18,
    lineHeight: 22,
    color: "rgba(255,255,255,0.55)",
    marginBottom: 12,
    textAlign: "left",
  },
  obMarketMiniRow: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    position: "relative",
    minHeight: IS_COMPACT_HEIGHT ? 132 : 152,
  },
  obMarketMiniCard: {
    flex: 1,
    height: IS_COMPACT_HEIGHT ? 132 : 152,
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  obMarketMiniImage: {
    ...StyleSheet.absoluteFillObject,
  },
  obMarketMiniOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  obMarketMiniTextBlock: {
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 28,
    zIndex: 1,
  },
  obMarketMiniTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 12,
    lineHeight: 15,
    color: "#FFFFFF",
  },
  obMarketMiniPrice: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 10,
    lineHeight: 14,
    color: "rgba(255,255,255,0.62)",
    marginTop: 4,
  },

  obMarketBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
    marginBottom: 16,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "#333333",
  },
  obMarketBadgeText: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 11,
    color: "#FFFFFF",
    letterSpacing: 1.4,
  },
  obP4Headline: {
    fontFamily: "AtkinsonHyperlegible_700Bold",
    fontWeight: "700",
    fontSize: 20,
    letterSpacing: -1,
    lineHeight: 24,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  obP4Scroll: {
    flex: 1,
    width: "100%",
  },
  obP4ScrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  obP4Inner: {
    width: "100%",
    alignItems: "center",
    paddingTop: 4,
  },
  obP4Subline: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 15,
    color: "#CCCCCC",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
    paddingHorizontal: 12,
  },
  obP4AccentInline: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    color: "#FFFFFF",
  },
  obRewardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    width: "100%",
    marginBottom: 20,
    marginTop: 4,
    justifyContent: "space-between",
  },
  obFlowSectionTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 13,
    color: "#838485",
    letterSpacing: 1.2,
    alignSelf: "flex-start",
    width: "100%",
    marginTop: 8,
    marginBottom: 14,
    paddingHorizontal: 2,
    textTransform: "uppercase" as const,
  },
  obRewardCard: {
    width: (SCREEN_WIDTH - 40 - 12) / 2,
    backgroundColor: "#1A1A1A",
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#333333",
  },
  obRewardImageWrap: {
    width: "100%",
    height: 96,
    position: "relative",
    backgroundColor: "#2A2A2A",
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    overflow: "hidden",
  },
  obRewardImage: {
    width: "100%",
    height: "100%",
  },
  obRewardImageScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  obRewardIconBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 34,
    height: 34,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  obRewardTextBlock: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    width: "100%",
  },
  obRewardTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 13,
    color: "#FFFFFF",
    textAlign: "left",
    marginBottom: 4,
  },
  obRewardDesc: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 11,
    color: "#838485",
    textAlign: "left",
    lineHeight: 15,
  },
  obFlowCard: {
    width: "100%",
    backgroundColor: "#1A1A1A",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 0,
    borderWidth: 1,
    borderColor: "#333333",
    overflow: "hidden",
    marginTop: 6,
    marginBottom: 8,
  },
  obFlowRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 18,
    gap: 14,
  },
  obFlowIconRing: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#252525",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  obFlowTextCol: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  obFlowTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 16,
    color: "#FFFFFF",
    letterSpacing: -0.2,
  },
  obFlowSubtitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 13,
    color: "#838485",
    lineHeight: 18,
  },
  obFlowDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#333333",
    marginLeft: 76,
    marginRight: 18,
  },
});
