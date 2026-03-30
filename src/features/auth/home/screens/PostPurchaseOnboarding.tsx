import { Ionicons } from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
  ScrollView,
  Image,
  ActivityIndicator,
  type ImageStyle,
  type StyleProp,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { storage } from "../../../../app/config/mmkv";
import { imageCache } from "../../../../services/cache/imageCache";
import {
  protocolService,
  type IProtocol,
} from "../../../../services/firebase/protocolService";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const STORAGE_KEY = "hasSeenTaskIntro";

const TOTAL_PAGES = 4;

const ACCENT_PALETTE = [
  "#0084FF",
  "#4CAF50",
  "#FF6B35",
  "#9C27B0",
  "#FFB300",
  "#EB483F",
];

function accentForProtocol(id: string, index: number): string {
  let h = index;
  for (let i = 0; i < id.length; i++) {
    h += id.charCodeAt(i);
  }
  return ACCENT_PALETTE[h % ACCENT_PALETTE.length];
}

const DAY_OPTIONS = [
  { label: "Hoje", value: "today", icon: "flash" as const },
  { label: "Amanhã", value: "tomorrow", icon: "sunny" as const },
  { label: "Próxima segunda", value: "next_monday", icon: "calendar" as const },
];

/** Só se o Firebase falhar — textos alinhados ao protocolo Bruce Wayne */
const FALLBACK_DAY1_PROTOCOLS: IProtocol[] = [
  {
    id: "fallback-1",
    title: "Jejum matinal",
    time: "04:00",
    description: "Período em jejum após acordar.",
    createdAt: null,
    updatedAt: null,
  },
  {
    id: "fallback-2",
    title: "Exercício físico",
    time: "01:00",
    description: "Atividade física do protocolo.",
    createdAt: null,
    updatedAt: null,
  },
  {
    id: "fallback-3",
    title: "Leitura",
    time: "00:30",
    description: "Leitura focada.",
    createdAt: null,
    updatedAt: null,
  },
  {
    id: "fallback-4",
    title: "Trabalho focado",
    time: "04:00",
    description: "Bloco de foco profundo.",
    createdAt: null,
    updatedAt: null,
  },
];

const REWARD_TYPES = [
  {
    icon: "videocam" as const,
    title: "Conteúdo exclusivo",
    desc: "Vídeos e aulas com especialistas",
    color: "#0084FF",
    imageUrl:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&q=80",
  },
  {
    icon: "people" as const,
    title: "Networking",
    desc: "Acesso a comunidades privadas",
    color: "#4CAF50",
    imageUrl:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80",
  },
  {
    icon: "location" as const,
    title: "Eventos presenciais",
    desc: "Encontros e workshops ao vivo",
    color: "#FF6B35",
    imageUrl:
      "https://images.unsplash.com/photo-1540575467063-27a6d7b418f8?w=600&q=80",
  },
  {
    icon: "globe" as const,
    title: "Eventos online",
    desc: "Mentorias e lives exclusivas",
    color: "#9C27B0",
    imageUrl:
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&q=80",
  },
];

/**
 * Arte para a tela 3 (prévia “Dia 1”). URLs públicas Unsplash — podes substituir
 * por links do vosso CDN ou outras imagens com licença adequada.
 */
const P3_SHOWCASE_PAINTING_URL =
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=85";

const P3_DAY1_COLLECTION_THUMB_URL =
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=240&q=80";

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

function ensureAnimArrayLength(arr: Animated.Value[], n: number): void {
  while (arr.length < n) {
    arr.push(new Animated.Value(0));
  }
}

interface ProtocolPreviewRowProps {
  protocol: IProtocol;
  index: number;
  anim: Animated.Value;
  accent: string;
}

const ProtocolPreviewRow: React.FC<ProtocolPreviewRowProps> = ({
  protocol,
  index: _index,
  anim,
  accent,
}) => {
  const [thumbUri, setThumbUri] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      if (!protocol.imageUrl) {
        setThumbUri(null);
        return;
      }
      try {
        const cached = await imageCache.getCachedImageUrl(protocol.imageUrl);
        if (!cancelled) {
          setThumbUri(cached || protocol.imageUrl);
        }
      } catch {
        if (!cancelled) {
          setThumbUri(protocol.imageUrl);
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [protocol.imageUrl]);

  const displayTime = protocol.time?.includes(":")
    ? protocol.time.split(":").length >= 3
      ? protocol.time.slice(0, 5)
      : protocol.time
    : protocol.time;

  return (
    <Animated.View
      style={[
        styles.obTaskCard,
        {
          opacity: anim,
          transform: [
            {
              translateX: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [-36, 0],
              }),
            },
          ],
        },
      ]}
    >
      <View style={[styles.obTaskAccentBar, { backgroundColor: accent }]} />
      <View style={styles.obTaskCardInner}>
        <View style={styles.obTaskTopRow}>
          {thumbUri || protocol.imageUrl ? (
            <Image
              source={{ uri: thumbUri || protocol.imageUrl }}
              style={styles.obTaskThumb}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.obTaskThumbPlaceholder,
                { backgroundColor: `${accent}35` },
              ]}
            >
              <Ionicons name="flash-outline" size={26} color="#FFFFFF" />
            </View>
          )}
          <View style={styles.obTaskMainCol}>
            <View style={styles.obTaskTimePill}>
              <Ionicons name="time-outline" size={12} color="#FFFFFF" />
              <Text style={styles.obTaskTimePillText}>{displayTime}</Text>
            </View>
            <Text style={styles.obTaskTitle} numberOfLines={2}>
              {protocol.title}
            </Text>
            <Text style={styles.obTaskSubtitle} numberOfLines={2}>
              {protocol.description || "Tarefa do seu protocolo"}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#838485" />
        </View>
      </View>
    </Animated.View>
  );
};

interface RewardPhotoCardProps {
  reward: (typeof REWARD_TYPES)[0];
  index: number;
  anim: Animated.Value;
}

const RewardPhotoCard: React.FC<RewardPhotoCardProps> = ({
  reward,
  index: _index,
  anim,
}) => {
  const [imgUri, setImgUri] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const u = await imageCache.getCachedImageUrl(reward.imageUrl);
        if (!cancelled) {
          setImgUri(u || reward.imageUrl);
        }
      } catch {
        if (!cancelled) {
          setImgUri(reward.imageUrl);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [reward.imageUrl]);

  return (
    <Animated.View
      style={[
        styles.obRewardCard,
        {
          opacity: anim,
          transform: [
            {
              scale: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.92, 1],
              }),
            },
          ],
        },
      ]}
    >
      <View style={styles.obRewardImageWrap}>
        <Image
          source={{ uri: imgUri || reward.imageUrl }}
          style={styles.obRewardImage}
          resizeMode="cover"
        />
        <View style={styles.obRewardImageScrim} />
        <View
          style={[styles.obRewardIconBadge, { backgroundColor: reward.color }]}
        >
          <Ionicons name={reward.icon} size={18} color="#FFFFFF" />
        </View>
      </View>
      <View style={styles.obRewardTextBlock}>
        <Text style={styles.obRewardTitle}>{reward.title}</Text>
        <Text style={styles.obRewardDesc}>{reward.desc}</Text>
      </View>
    </Animated.View>
  );
};

export const PostPurchaseOnboarding: React.FC = () => {
  const { top, bottom } = useSafeAreaInsets();
  const navigation = useNavigation();
  const [currentPage, setCurrentPage] = useState(0);
  /** Padrão "Hoje" como no onboarding de referência */
  const [selectedDay, setSelectedDay] = useState<string | null>("today");
  const [protocols, setProtocols] = useState<IProtocol[]>([]);
  const [protocolsLoading, setProtocolsLoading] = useState(true);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const taskAnimsRef = useRef<Animated.Value[]>([]);

  const rewardAnims = useRef(
    REWARD_TYPES.map(() => new Animated.Value(0))
  ).current;

  const displayProtocols = useMemo(() => {
    if (protocols.length > 0) {
      return protocols;
    }
    return FALLBACK_DAY1_PROTOCOLS;
  }, [protocols]);

  ensureAnimArrayLength(taskAnimsRef.current, displayProtocols.length);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        setProtocolsLoading(true);
        const list = await protocolService.getAllProtocols();
        if (!cancelled && Array.isArray(list) && list.length > 0) {
          setProtocols(list);
        }
      } catch {
        /* fallback list */
      } finally {
        if (!cancelled) {
          setProtocolsLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const paintingScale = useRef(new Animated.Value(0)).current;
  const paintingRotate = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: currentPage / (TOTAL_PAGES - 1),
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [currentPage, progressAnim]);

  useEffect(() => {
    if (currentPage !== 1) return;
    const n = displayProtocols.length;
    ensureAnimArrayLength(taskAnimsRef.current, n);
    const anims = taskAnimsRef.current.slice(0, n);
    anims.forEach((a) => a.setValue(0));
    const animations = anims.map((anim, index) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 400,
        delay: index * 120,
        useNativeDriver: true,
      })
    );
    Animated.stagger(120, animations).start();
  }, [currentPage, displayProtocols]);

  useEffect(() => {
    if (currentPage === 2) {
      Animated.sequence([
        Animated.parallel([
          Animated.spring(paintingScale, {
            toValue: 1,
            friction: 4,
            tension: 40,
            useNativeDriver: true,
          }),
          Animated.timing(paintingRotate, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
        Animated.loop(
          Animated.sequence([
            Animated.timing(glowAnim, {
              toValue: 1,
              duration: 1500,
              useNativeDriver: true,
            }),
            Animated.timing(glowAnim, {
              toValue: 0,
              duration: 1500,
              useNativeDriver: true,
            }),
          ])
        ),
      ]).start();
    } else {
      paintingScale.setValue(0);
      paintingRotate.setValue(0);
      glowAnim.setValue(0);
    }
  }, [currentPage, paintingScale, paintingRotate, glowAnim]);

  useEffect(() => {
    if (currentPage === 3) {
      const animations = rewardAnims.map((anim, index) =>
        Animated.spring(anim, {
          toValue: 1,
          friction: 5,
          tension: 40,
          delay: index * 150,
          useNativeDriver: true,
        })
      );
      Animated.stagger(150, animations).start();
    }
  }, [currentPage, rewardAnims]);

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
        taskAnimsRef.current.forEach((a) => a.setValue(0));
        rewardAnims.forEach((a) => a.setValue(0));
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
    [fadeAnim, slideAnim, rewardAnims]
  );

  const handleNext = useCallback(() => {
    if (currentPage === 0 && !selectedDay) return;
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
  }, [currentPage, selectedDay, animateTransition, navigation]);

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
      <View style={styles.iconCircleLarge}>
        <Ionicons name="calendar" size={48} color="#FFFFFF" />
      </View>

      <Text style={styles.pageTitle}>Que dia quer{"\n"}começar o desafio?</Text>
      <Text style={styles.pageSubtitle}>
        Escolha o melhor momento para iniciar sua transformação
      </Text>

      <View style={styles.dayOptionsContainer}>
        {DAY_OPTIONS.map((option) => {
          const isSelected = selectedDay === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              style={[styles.dayOption, isSelected && styles.dayOptionSelected]}
              onPress={() => setSelectedDay(option.value)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.dayOptionIcon,
                  isSelected && styles.dayOptionIconSelected,
                ]}
              >
                <Ionicons
                  name={option.icon}
                  size={24}
                  color={isSelected ? "#000000" : "#FFFFFF"}
                />
              </View>
              <Text
                style={[
                  styles.dayOptionLabel,
                  isSelected && styles.dayOptionLabelSelected,
                ]}
              >
                {option.label}
              </Text>
              {isSelected && (
                <View style={styles.dayOptionCheck}>
                  <Ionicons name="checkmark-circle" size={22} color="#0084FF" />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.motivationCard}>
        <Ionicons name="flame" size={20} color="#FF6B35" />
        <Text style={styles.motivationText}>
          Quanto antes começar, mais rápido verá resultados
        </Text>
      </View>
    </View>
  );

  const renderPage2 = () => (
    <View style={styles.pageContainer}>
      <View style={styles.obProtocolBadge}>
        <Ionicons name="shield-checkmark" size={14} color="#FFFFFF" />
        <Text style={styles.obProtocolBadgeText}>SEU PROTOCOLO</Text>
      </View>

      <Text style={styles.obHeadline}>Essas são as{"\n"}suas tarefas</Text>
      <Text style={styles.obHeadlineAccent}>Não falhe.</Text>

      <ScrollView
        style={styles.obTaskList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.obTaskListContent}
      >
        {protocolsLoading ? (
          <View style={styles.obTaskLoadingWrap}>
            <ActivityIndicator color="#EB483F" />
            <Text style={styles.obTaskLoadingText}>
              A carregar o seu protocolo…
            </Text>
          </View>
        ) : (
          displayProtocols.map((protocol, index) => {
            const anim = taskAnimsRef.current[index];
            if (!anim) {
              return null;
            }
            return (
              <ProtocolPreviewRow
                key={protocol.id}
                protocol={protocol}
                index={index}
                anim={anim}
                accent={accentForProtocol(protocol.id, index)}
              />
            );
          })
        )}
      </ScrollView>

      <View style={styles.obDisciplineCard}>
        <View style={styles.obDisciplineIconWrap}>
          <Ionicons name="flash" size={18} color="#EB483F" />
        </View>
        <Text style={styles.obDisciplineText}>
          Disciplina é o que separa quem sonha de quem conquista
        </Text>
      </View>
    </View>
  );

  const renderPage3 = () => {
    const rotation = paintingRotate.interpolate({
      inputRange: [0, 1],
      outputRange: ["-10deg", "0deg"],
    });

    const glowOpacity = glowAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0.3, 0.8],
    });

    return (
      <View style={styles.pageContainer}>
        <Text style={styles.obP3Headline}>A cada dia{"\n"}completado</Text>
        <Text style={styles.obP3Subline}>
          você ganha uma{" "}
          <Text style={styles.obP3Emph}>pintura</Text>
        </Text>

        <View style={styles.obPaintingShowcase}>
          <Animated.View
            style={[styles.obPaintingGlow, { opacity: glowOpacity }]}
          />
          <Animated.View
            style={[
              styles.obPaintingFrame,
              {
                transform: [
                  { scale: paintingScale },
                  { rotate: rotation },
                ],
              },
            ]}
          >
            <View style={styles.obPaintingCanvas}>
              <OnboardingCachedImage
                uri={P3_SHOWCASE_PAINTING_URL}
                style={StyleSheet.absoluteFillObject}
              />
              <View style={styles.obPaintingImageBottomScrim} />
              <View style={styles.obPaintingInner}>
                <Text style={styles.obPaintingDayLabel}>DIA 1</Text>
                <Text style={styles.obPaintingHint}>Prévia da galeria</Text>
              </View>
            </View>
            <View style={styles.obPaintingBorder} />
          </Animated.View>
        </View>

        <View style={styles.obInfoList}>
          <View style={styles.obInfoRow}>
            <View style={styles.obInfoDotGreen}>
              <Ionicons name="checkmark" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.obInfoText}>
              Complete todas as tarefas do dia
            </Text>
          </View>
          <View style={styles.obInfoRow}>
            <View style={styles.obInfoDotBlue}>
              <Ionicons name="color-palette" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.obInfoText}>
              Desbloqueie uma pintura exclusiva
            </Text>
          </View>
          <View style={styles.obInfoRow}>
            <View style={styles.obInfoDotGold}>
              <Ionicons name="trophy" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.obInfoText}>
              Monte sua coleção de conquistas
            </Text>
          </View>
        </View>

        <View style={styles.obCollectionRow}>
          {Array.from({ length: 7 }).map((_, i) => (
            <View key={i} style={styles.obCollectionSlot}>
              {i === 0 ? (
                <View style={styles.obCollectionFilled}>
                  <OnboardingCachedImage
                    uri={P3_DAY1_COLLECTION_THUMB_URL}
                    style={styles.obCollectionThumbImage}
                  />
                </View>
              ) : (
                <View style={styles.obCollectionEmpty}>
                  <Ionicons name="lock-closed" size={11} color="#838485" />
                </View>
              )}
              <Text style={styles.obCollectionDay}>Dia {i + 1}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const renderPage4 = () => (
    <View style={styles.pageContainer}>
      <View style={styles.obMarketBadge}>
        <Ionicons name="swap-horizontal" size={14} color="#0084FF" />
        <Text style={styles.obMarketBadgeText}>MARKETPLACE</Text>
      </View>

      <Text style={styles.obP4Headline}>E pode trocar{"\n"}essas pinturas</Text>
      <Text style={styles.obP4Accent}>Por conhecimento e networking</Text>

      <View style={styles.obRewardsGrid}>
        {REWARD_TYPES.map((reward, index) => (
          <RewardPhotoCard
            key={reward.title}
            reward={reward}
            index={index}
            anim={rewardAnims[index]}
          />
        ))}
      </View>

      <View style={styles.obFlowCard}>
        <View style={styles.obFlowItem}>
          <Ionicons name="checkmark-circle" size={26} color="#4CAF50" />
          <Text style={styles.obFlowLabel}>Complete{"\n"}tarefas</Text>
        </View>
        <Ionicons name="arrow-forward" size={18} color="#838485" />
        <View style={styles.obFlowItem}>
          <Ionicons name="color-palette" size={26} color="#0084FF" />
          <Text style={styles.obFlowLabel}>Ganhe{"\n"}pinturas</Text>
        </View>
        <Ionicons name="arrow-forward" size={18} color="#838485" />
        <View style={styles.obFlowItem}>
          <Ionicons name="gift" size={26} color="#FFB300" />
          <Text style={styles.obFlowLabel}>Troque por{"\n"}recompensas</Text>
        </View>
      </View>
    </View>
  );

  const pages = [renderPage1, renderPage2, renderPage3, renderPage4];
  const buttonLabel =
    currentPage === TOTAL_PAGES - 1 ? "Começar o desafio" : "Continuar";
  const isButtonDisabled = currentPage === 0 && !selectedDay;

  return (
    <View style={[styles.container, { paddingTop: top }]}>
      <View style={styles.header}>
        {currentPage > 0 ? (
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <View style={styles.backButton} />
        )}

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

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {pages[currentPage]()}
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottom + 16 }]}>
        <TouchableOpacity
          onPress={handleNext}
          disabled={isButtonDisabled}
          activeOpacity={0.8}
          style={styles.buttonWrapper}
        >
          <View
            style={[
              styles.buttonGradient,
              { backgroundColor: isButtonDisabled ? "#333333" : "#0084FF" },
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                isButtonDisabled && styles.buttonTextDisabled,
              ]}
            >
              {buttonLabel}
            </Text>
            <Ionicons
              name="arrow-forward"
              size={20}
              color={isButtonDisabled ? "#666666" : "#FFFFFF"}
            />
          </View>
        </TouchableOpacity>

        <View style={styles.dotsContainer}>
          {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === currentPage && styles.dotActive,
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.08)",
    justifyContent: "center",
    alignItems: "center",
  },
  progressBarContainer: {
    flex: 1,
    height: 4,
    justifyContent: "center",
  },
  progressBarTrack: {
    height: 4,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#0084FF",
    borderRadius: 2,
  },
  pageIndicator: {
    backgroundColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pageIndicatorText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 12,
    color: "#888888",
  },
  content: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  buttonWrapper: {
    borderRadius: 14,
    overflow: "hidden",
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 8,
  },
  buttonText: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 17,
    color: "#FFFFFF",
  },
  buttonTextDisabled: {
    color: "#666666",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  dotActive: {
    backgroundColor: "#0084FF",
    width: 24,
  },

  // Page common
  pageContainer: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  pageTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 32,
    color: "#FFFFFF",
    textAlign: "center",
    letterSpacing: -0.5,
    lineHeight: 38,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontFamily: "Avenir Next",
    fontWeight: "500",
    fontSize: 16,
    color: "#888888",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  pageTitleAccent: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 28,
    color: "#EB483F",
    textAlign: "center",
    marginBottom: 24,
  },
  pageTitleAccentBlue: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 22,
    color: "#0084FF",
    textAlign: "center",
    marginBottom: 24,
  },

  // Page 1 - Day selection
  iconCircleLarge: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "rgba(0, 132, 255, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(0, 132, 255, 0.3)",
  },
  dayOptionsContainer: {
    width: "100%",
    gap: 12,
    marginBottom: 24,
  },
  dayOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.08)",
  },
  dayOptionSelected: {
    backgroundColor: "rgba(0, 132, 255, 0.12)",
    borderColor: "#0084FF",
  },
  dayOptionIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.08)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  dayOptionIconSelected: {
    backgroundColor: "#0084FF",
  },
  dayOptionLabel: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 18,
    color: "#FFFFFF",
    flex: 1,
  },
  dayOptionLabelSelected: {
    color: "#FFFFFF",
  },
  dayOptionCheck: {
    marginLeft: 8,
  },
  motivationCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 107, 53, 0.1)",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: "rgba(255, 107, 53, 0.2)",
  },
  motivationText: {
    fontFamily: "Avenir Next",
    fontWeight: "500",
    fontSize: 14,
    color: "#FF6B35",
    flex: 1,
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

  obP3Headline: {
    fontFamily: "AtkinsonHyperlegible_700Bold",
    fontWeight: "700",
    fontSize: 30,
    letterSpacing: -1.2,
    lineHeight: 36,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 6,
  },
  obP3Subline: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 17,
    color: "#CCCCCC",
    textAlign: "center",
    marginBottom: 18,
  },
  obP3Emph: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    color: "#FFFFFF",
  },
  obPaintingShowcase: {
    alignItems: "center",
    justifyContent: "center",
    height: 196,
    width: "100%",
    marginBottom: 18,
  },
  obPaintingGlow: {
    position: "absolute",
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: "#EB483F",
  },
  obPaintingFrame: {
    width: 150,
    height: 172,
    borderRadius: 7,
    overflow: "hidden",
    backgroundColor: "#1A1A1A",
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
    flexWrap: "wrap",
    gap: 8,
    width: "100%",
    justifyContent: "center",
  },
  obCollectionSlot: {
    alignItems: "center",
    gap: 4,
    width: 44,
  },
  obCollectionFilled: {
    width: "100%",
    height: 50,
    borderRadius: 7,
    backgroundColor: "#2A2A2A",
    overflow: "hidden",
  },
  obCollectionThumbImage: {
    width: "100%",
    height: "100%",
  },
  obCollectionEmpty: {
    width: "100%",
    height: 50,
    borderRadius: 7,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333333",
  },
  obCollectionDay: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 10,
    color: "#838485",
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
    color: "#0084FF",
    letterSpacing: 1.4,
  },
  obP4Headline: {
    fontFamily: "AtkinsonHyperlegible_700Bold",
    fontWeight: "700",
    fontSize: 28,
    letterSpacing: -1,
    lineHeight: 34,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 6,
  },
  obP4Accent: {
    fontFamily: "Avenir Next",
    fontWeight: "700",
    fontSize: 17,
    color: "#0084FF",
    textAlign: "center",
    marginBottom: 20,
  },
  obRewardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    width: "100%",
    marginBottom: 20,
  },
  obRewardCard: {
    width: (SCREEN_WIDTH - 48 - 12) / 2,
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#1A1A1A",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    width: "100%",
    borderWidth: 1,
    borderColor: "#333333",
  },
  obFlowItem: {
    alignItems: "center",
    gap: 6,
  },
  obFlowLabel: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 10,
    color: "#CCCCCC",
    textAlign: "center",
    lineHeight: 13,
  },
});
