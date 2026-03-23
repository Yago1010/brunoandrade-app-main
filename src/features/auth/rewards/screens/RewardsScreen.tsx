import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
} from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  useAnimatedScrollHandler,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ASSETS } from "../../../../app/constants/assets";
import { imageCache } from "../../../../services/cache/imageCache";
import { rewardsScreenCache } from "../../../../services/cache/rewardsScreenCache";
import { blockedAppsService } from "../../../../services/firebase/blockedAppsService";
import { completedDaysService } from "../../../../services/firebase/completedDaysService";
import { firestoreService } from "../../../../services/firebase/firestoreService";
import { protocolService } from "../../../../services/firebase/protocolService";
import {
  rewardService,
  type IReward,
} from "../../../../services/firebase/rewardService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import { getLocalDateString } from "../../../../utils/dateUtils";
import { BlockedAppsManager } from "../../home/components/BlockedAppsManager";

interface IBlockedApp {
  id: string;
  name: string;
  icon?: string;
  iconUrl?: string;
}

export const RewardsScreen: React.FC = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const { user } = useAuthState();
  const { t } = useI18n();

  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [blockedApps, setBlockedApps] = useState<IBlockedApp[]>([]);
  const [currentReward, setCurrentReward] = useState<IReward | null>(null);
  const [todayEarnedReward, setTodayEarnedReward] = useState<
    IReward | null | undefined
  >(undefined);
  const [earnedRewards, setEarnedRewards] = useState<IReward[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState("");
  const [currentDay, setCurrentDay] = useState(1);
  const [balance, setBalance] = useState(0);
  const [cachedImageUrl, setCachedImageUrl] = useState<string | null>(null);
  const imageLoadStartTime = useRef<number | null>(null);
  const [isTimeUp, setIsTimeUp] = useState(false);

  const CARD_WIDTH = 210;
  const MAX_SWIPE = Math.ceil(CARD_WIDTH - 50);

  const absoluteX = useSharedValue(0);
  const absoluteY = useSharedValue(0);
  const rotateX = useSharedValue(0);
  const rotateY = useSharedValue(0);
  const imageScale = useSharedValue(1);
  const scrollY = useSharedValue(0);
  const lastScrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      const deltaY = event.contentOffset.y - lastScrollY.value;
      scrollY.value = event.contentOffset.y;

      if (Math.abs(deltaY) > 0) {
        rotateY.value = deltaY * 0.5;
        imageScale.value = 1.05;
      }
    },
    onEndDrag: () => {
      rotateY.value = withSpring(0);
      imageScale.value = withSpring(1);
    },
    onMomentumEnd: () => {
      lastScrollY.value = scrollY.value;
      rotateY.value = withSpring(0);
      imageScale.value = withSpring(1);
    },
  });

  const dragGesture = Gesture.Pan()
    .enableTrackpadTwoFingerGesture(true)
    .onBegin((e) => {
      absoluteX.value = e.absoluteX;
      absoluteY.value = e.absoluteY;
    })
    .onUpdate((e) => {
      const x = e.absoluteX - absoluteX.value;
      const y = e.absoluteY - absoluteY.value;

      if (Math.abs(x) < MAX_SWIPE) {
        rotateX.value = x;
        imageScale.value = 1.1;
      }
      if (Math.abs(y) < MAX_SWIPE) {
        rotateY.value = y;
        imageScale.value = 1.1;
      }
    })
    .onEnd(() => {
      rotateX.value = withSpring(0);
      rotateY.value = withSpring(0);
      imageScale.value = withSpring(1);
    });

  const animatedImageStyle = useAnimatedStyle(() => {
    const gestureXRotation = interpolate(
      rotateX.value,
      [-MAX_SWIPE, MAX_SWIPE],
      [-15, 15],
      {
        extrapolateLeft: Extrapolation.CLAMP,
        extrapolateRight: Extrapolation.CLAMP,
      }
    );

    const gestureYRotation = interpolate(
      rotateY.value,
      [-MAX_SWIPE, MAX_SWIPE],
      [15, -15],
      {
        extrapolateLeft: Extrapolation.CLAMP,
        extrapolateRight: Extrapolation.CLAMP,
      }
    );

    return {
      transform: [
        { perspective: 1500 },
        { rotateX: `${gestureYRotation}deg` },
        { rotateY: `${gestureXRotation}deg` },
        { scale: imageScale.value },
      ],
    };
  });

  const calculateTimeRemaining = useCallback(() => {
    const now = new Date();
    const today = new Date(now);
    today.setHours(23, 0, 0, 0);

    const diff = today.getTime() - now.getTime();

    if (diff <= 0) {
      setTimeRemaining("0h 0m 0s");
      setIsTimeUp(true);
      return;
    }

    setIsTimeUp(false);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    setTimeRemaining(
      `${hours}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`
    );
  }, []);

  useEffect(() => {
    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);
    return () => clearInterval(interval);
  }, [calculateTimeRemaining]);

  useEffect(() => {
    const updateDataInRealTime = async () => {
      if (!user?.id) return;

      try {
        const userProfile = await firestoreService.getUserProfile(user.id);
        setBalance(userProfile?.balance || 0);

        const completedDaysData = await completedDaysService.getCompletedDays(
          user.id
        );
        const today = getLocalDateString();
        const todayData = completedDaysData?.completedDays[today];
        if (todayData) {
          setCompletedTasks(todayData.completedTasks);

          if (todayData.earnedRewardId) {
            const allRewards = await rewardService.getAllRewards();
            const earnedReward = allRewards.find(
              (r) => r.id === todayData.earnedRewardId
            );
            if (earnedReward) {
              setTodayEarnedReward(earnedReward);
              setCurrentReward(null);
            }
          } else if (todayData.baseRewardId) {
            const allRewards = await rewardService.getAllRewards();
            const baseReward = allRewards.find(
              (r) => r.id === todayData.baseRewardId
            );
            if (baseReward) {
              setCurrentReward(baseReward);
              setTodayEarnedReward(null);
            }
          } else if (
            todayData.completedTasks.length > 0 &&
            !todayData.earnedRewardId &&
            !todayData.baseRewardId
          ) {
            const nextReward = await rewardService.getNextRewardForUser(
              user.id
            );
            if (nextReward) {
              await completedDaysService.saveBaseReward(
                user.id,
                today,
                nextReward.id
              );
              setCurrentReward(nextReward);
              setTodayEarnedReward(null);
            }
          }
        }

        const day = await completedDaysService.getCurrentDay(user.id);
        setCurrentDay(day);

        const earned = await rewardService.getEarnedRewardsForUser(user.id);
        setEarnedRewards(earned);
      } catch {}
    };

    updateDataInRealTime();

    const interval = setInterval(updateDataInRealTime, 2000);

    return () => clearInterval(interval);
  }, [user?.id]);

  const grantReward = useCallback(
    async (
      rewardId: string,
      userId: string,
      date: string,
      reloadCallback: () => Promise<void>
    ) => {
      try {
        const reward = await rewardService
          .getAllRewards()
          .then((rewards) => rewards.find((r) => r.id === rewardId));

        if (!reward) {
          return;
        }

        const completedDaysData =
          await completedDaysService.getCompletedDays(userId);
        const todayData = completedDaysData?.completedDays[date];
        if (todayData?.earnedRewardId === rewardId) {
          return;
        }

        await rewardService.grantRewardToUser(rewardId, userId);
        await completedDaysService.saveEarnedReward(userId, date, rewardId);
        await firestoreService.incrementUserBalance(userId, reward.value);
        await reloadCallback();
      } catch {}
    },
    []
  );

  const loadData = useCallback(
    async (skipLoading = false) => {
      if (!user?.id) return;

      try {
        const cachedData = rewardsScreenCache.getData(user.id);
        if (cachedData && !skipLoading) {
          setCompletedTasks(cachedData.completedTasks);
          setCurrentReward(cachedData.currentReward);
          setTodayEarnedReward(cachedData.todayEarnedReward);
          setEarnedRewards(cachedData.earnedRewards);
          setBalance(cachedData.balance);
          setCurrentDay(cachedData.currentDay);
          setBlockedApps(cachedData.blockedApps);
          setLoading(false);
        } else if (!skipLoading) {
          setLoading(true);
        }

        const allProtocols = await protocolService.getAllProtocols();
        const day = await completedDaysService.getCurrentDay(user.id);
        const completedDaysData = await completedDaysService.getCompletedDays(
          user.id
        );
        const today = getLocalDateString();
        const todayData = completedDaysData?.completedDays[today];

        let newCompletedTasks: string[] = [];
        let newCurrentReward: IReward | null = null;
        let newTodayEarnedReward: IReward | null | undefined = undefined;

        if (todayData) {
          newCompletedTasks = todayData.completedTasks;

          if (todayData.earnedRewardId) {
            const allRewards = await rewardService.getAllRewards();
            const earnedReward = allRewards.find(
              (r) => r.id === todayData.earnedRewardId
            );
            if (earnedReward) {
              newTodayEarnedReward = earnedReward;
              newCurrentReward = null;
            }
          } else if (todayData.baseRewardId) {
            const allRewards = await rewardService.getAllRewards();
            const baseReward = allRewards.find(
              (r) => r.id === todayData.baseRewardId
            );
            if (baseReward) {
              newCurrentReward = baseReward;
              newTodayEarnedReward = null;
            } else {
              const nextReward = await rewardService.getNextRewardForUser(
                user.id
              );
              newCurrentReward = nextReward;
              newTodayEarnedReward = null;
            }
          } else {
            const nextReward = await rewardService.getNextRewardForUser(
              user.id
            );
            newCurrentReward = nextReward;
            newTodayEarnedReward = null;

            if (
              newCompletedTasks.length > 0 &&
              nextReward &&
              !todayData.baseRewardId
            ) {
              await completedDaysService.saveBaseReward(
                user.id,
                today,
                nextReward.id
              );
            }
          }
        } else {
          newCompletedTasks = [];
          const nextReward = await rewardService.getNextRewardForUser(user.id);
          newCurrentReward = nextReward;
          newTodayEarnedReward = null;
        }

        const userProfile = await firestoreService.getUserProfile(user.id);
        const newBalance = userProfile?.balance || 0;

        const apps = await blockedAppsService.getActiveBlockedApps(user.id);
        const formattedApps: IBlockedApp[] = apps.map((app) => ({
          id: app.packageName,
          name: app.appName,
          icon: app.icon,
          iconUrl: app.iconUrl,
        }));

        const earned = await rewardService.getEarnedRewardsForUser(user.id);

        setCurrentDay(day);
        setCompletedTasks(newCompletedTasks);
        setCurrentReward(newCurrentReward);
        setTodayEarnedReward(newTodayEarnedReward);
        setBalance(newBalance);
        setBlockedApps(formattedApps);
        setEarnedRewards(earned);

        rewardsScreenCache.saveData(user.id, {
          completedTasks: newCompletedTasks,
          currentReward: newCurrentReward,
          todayEarnedReward: newTodayEarnedReward,
          earnedRewards: earned,
          balance: newBalance,
          currentDay: day,
          blockedApps: formattedApps,
        });

        if (todayData && !todayData.earnedRewardId) {
          const completedCount = todayData.completedTasks.length;

          if (completedCount === allProtocols.length && completedCount > 0) {
            const rewardToGrant = await rewardService.getNextRewardForUser(
              user.id
            );
            if (rewardToGrant) {
              if (!todayData.baseRewardId) {
                await completedDaysService.saveBaseReward(
                  user.id,
                  today,
                  rewardToGrant.id
                );
              }
              await grantReward(rewardToGrant.id, user.id, today, loadData);
            }
          }
        }
      } catch {
      } finally {
        setLoading(false);
      }
    },
    [user?.id, grantReward]
  );

  const reloadBlockedApps = useCallback(async () => {
    if (!user?.id) {
      return;
    }
    try {
      const apps = await blockedAppsService.getActiveBlockedApps(user.id);
      const formattedApps: IBlockedApp[] = apps.map((app) => ({
        id: app.packageName,
        name: app.appName,
        icon: app.icon,
        iconUrl: app.iconUrl,
      }));
      setBlockedApps(formattedApps);
    } catch {}
  }, [user?.id]);

  useEffect(() => {
    if (user?.id) {
      const cachedData = rewardsScreenCache.getData(user.id);
      if (cachedData) {
        setCompletedTasks(cachedData.completedTasks);
        setCurrentReward(cachedData.currentReward);
        setTodayEarnedReward(cachedData.todayEarnedReward);
        setEarnedRewards(cachedData.earnedRewards);
        setBalance(cachedData.balance);
        setCurrentDay(cachedData.currentDay);
        setBlockedApps(cachedData.blockedApps);
        setLoading(false);
        loadData(true);
      } else {
        loadData();
      }
    }
  }, [user?.id, loadData]);

  useEffect(() => {
    const performSync = async () => {
      if (user?.id) {
        try {
          const { daySyncService } =
            await import("../../../../services/timer/daySyncService");
          await daySyncService.forceSync(user.id);

          const completedDaysData = await completedDaysService.getCompletedDays(
            user.id
          );
          const today = getLocalDateString();
          const todayData = completedDaysData?.completedDays[today];
          if (todayData) {
            setCompletedTasks(todayData.completedTasks);
          }

          const day = await completedDaysService.getCurrentDay(user.id);
          setCurrentDay(day);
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

        const cachedData = rewardsScreenCache.getData(user.id);
        if (cachedData) {
          setCompletedTasks(cachedData.completedTasks);
          setCurrentReward(cachedData.currentReward);
          setTodayEarnedReward(cachedData.todayEarnedReward);
          setEarnedRewards(cachedData.earnedRewards);
          setBalance(cachedData.balance);
          setCurrentDay(cachedData.currentDay);
          setBlockedApps(cachedData.blockedApps);
          setLoading(false);
          loadData(true);
        } else {
          loadData();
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
  }, [navigation, loadData, user?.id]);

  const getCurrentRewardImage = useCallback((): string | null => {
    if (todayEarnedReward) {
      return rewardService.getHighestIndexImage(todayEarnedReward);
    }

    if (!currentReward) return null;

    const completedCount = completedTasks.length;
    const sortedImages = currentReward.images
      ? [...currentReward.images].sort((a, b) => a.index - b.index)
      : [];

    if (sortedImages.length === 0) {
      return currentReward.imageUrl || null;
    }

    const maxIndex = sortedImages[sortedImages.length - 1].index;
    const targetIndex = Math.min(completedCount, maxIndex - 1);
    const image = sortedImages.find((img) => img.index === targetIndex);
    return image?.url || sortedImages[0]?.url || null;
  }, [currentReward, todayEarnedReward, completedTasks]);

  const rewardImageUrl = useMemo(
    () => getCurrentRewardImage(),
    [getCurrentRewardImage]
  );

  useEffect(() => {
    setCachedImageUrl(null);

    const loadCachedImage = async () => {
      if (rewardImageUrl) {
        const cachedUrl = await imageCache.getCachedImageUrl(rewardImageUrl);
        setCachedImageUrl(cachedUrl);
      } else {
        setCachedImageUrl(null);
      }
    };

    loadCachedImage();
  }, [rewardImageUrl]);

  const handleManageApps = () => {
    navigation.navigate("ManageApps" as never);
  };

  const handleBalancePress = () => {
    navigation.navigate("Marketplace" as never);
  };

  const formatBalance = (value: number): string => {
    if (value >= 1000000) {
      const millions = value / 1000000;
      return `${millions.toFixed(millions % 1 === 0 ? 0 : 1)}M`;
    }
    if (value >= 1000) {
      const thousands = value / 1000;
      return `${Math.round(thousands)}k`;
    }
    return value.toString();
  };

  if (loading) {
    return (
      <ImageBackground
        source={ASSETS.home.background}
        style={styles.container}
        resizeMode="cover"
      >
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>{t("common.rewards.loading")}</Text>
        </View>
      </ImageBackground>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ImageBackground
        source={ASSETS.home.background}
        style={styles.container}
        resizeMode="cover"
      >
        <Animated.ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
        >
          <View style={[styles.header, { paddingTop: top + 16 }]}>
            <Text style={styles.headerTitle}>{t("common.home.title")}</Text>

            <View style={styles.headerSecondRow}>
              <View style={styles.headerLeft}>
                <Ionicons name="flame" size={16} color="#FFFFFF" />
                <Text style={styles.streakText}>{currentDay}</Text>
              </View>
              <TouchableOpacity
                style={styles.balanceCard}
                onPress={handleBalancePress}
              >
                <Text style={styles.balanceValue}>
                  $ {formatBalance(balance)}
                </Text>
                <Ionicons name="storefront-outline" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.completeTasksContainer}>
            <Ionicons name="easel" size={16} color="#FFFFFF" />
            <Text style={styles.completeTasksText}>
              {currentReward?.name ||
                todayEarnedReward?.name ||
                t("common.rewards.completeTasks")}
            </Text>
          </View>

          <View style={styles.centerContainer}>
            {rewardImageUrl ? (
              <GestureDetector gesture={dragGesture}>
                <Animated.View
                  style={[styles.paintImageContainer, animatedImageStyle]}
                >
                  <Image
                    source={{
                      uri: cachedImageUrl || rewardImageUrl,
                    }}
                    style={styles.paintImage}
                    resizeMode="cover"
                    onLoadStart={() => {
                      imageLoadStartTime.current = Date.now();
                    }}
                    onLoadEnd={() => {
                      imageLoadStartTime.current = null;
                    }}
                  />
                </Animated.View>
              </GestureDetector>
            ) : (
              <View style={styles.placeholderImage}>
                <Text style={styles.placeholderText}>
                  {t("common.rewards.noReward")}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.statsContainer}>
            <Text style={styles.statValue}>{timeRemaining}</Text>
            <Text style={styles.statLabel}>
              {isTimeUp
                ? t("common.rewards.failedLabel")
                : t("common.rewards.timeRemainingLabel")}
            </Text>
          </View>

          <BlockedAppsManager
            blockedApps={blockedApps}
            onManageApps={handleManageApps}
            onAppsUpdated={reloadBlockedApps}
          />

          <View style={styles.rewardsSection}>
            <Text style={styles.rewardsTitle}>{t("common.rewards.title")}</Text>
            {earnedRewards.length > 0 ? (
              <View style={styles.rewardsGrid}>
                {earnedRewards.map((reward, index) => {
                  const imageUrl = rewardService.getHighestIndexImage(reward);
                  const rotation = index % 2 === 0 ? -2 : 2;
                  return (
                    <View key={reward.id} style={styles.rewardCard}>
                      {imageUrl ? (
                        <Image
                          source={{ uri: imageUrl }}
                          style={[
                            styles.rewardImage,
                            { transform: [{ rotate: `${rotation}deg` }] },
                          ]}
                          resizeMode="cover"
                        />
                      ) : (
                        <View
                          style={[
                            styles.rewardPlaceholder,
                            { transform: [{ rotate: `${rotation}deg` }] },
                          ]}
                        >
                          <Text style={styles.rewardPlaceholderText}>
                            {reward.name}
                          </Text>
                        </View>
                      )}
                      <Text style={styles.rewardValue}>
                        ${formatBalance(reward.value)}
                      </Text>
                    </View>
                  );
                })}
              </View>
            ) : (
              <Text style={styles.noRewardsText}>
                {t("common.rewards.noRewards")}
              </Text>
            )}
          </View>

          <View style={{ height: 150 }} />
        </Animated.ScrollView>
      </ImageBackground>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontFamily: "Avenir Next",
    color: "#FFFFFF",
    fontSize: 16,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 16,
    backgroundColor: "transparent",
  },
  headerTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 16,
    letterSpacing: -0.32,
    color: "#838485",
    textAlign: "center",
    marginBottom: 12,
  },
  headerSecondRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  streakText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 16,
    color: "#FFFFFF",
  },
  balanceCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  balanceValue: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 16,
    letterSpacing: -0.32,
    color: "#FFFFFF",
  },
  completeTasksContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 0,
    marginBottom: 8,
  },
  completeTasksText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 16,
    color: "#FFFFFF",
  },
  centerContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 24,
    marginTop: 48,
    position: "relative",
  },
  paintImageContainer: {
    width: 210,
    height: 280,
    borderRadius: 16,
    overflow: "hidden",
  },
  paintImage: {
    width: 210,
    height: 280,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  placeholderImage: {
    width: 220,
    height: 280,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  placeholderText: {
    fontFamily: "Avenir Next",
    color: "#FFFFFF",
    fontSize: 14,
    opacity: 0.5,
  },
  statsContainer: {
    alignItems: "center",
    marginTop: 16,
    marginBottom: 8,
  },
  statValue: {
    fontFamily: "AtkinsonHyperlegible_400Regular",
    fontWeight: "400",
    fontStyle: "normal",
    fontSize: 54,
    lineHeight: 54,
    letterSpacing: -4.32,
    color: "#FFFFFF",
  },
  statLabel: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 12,
    letterSpacing: 0,
    color: "#CCCCCC",
    marginTop: 4,
    textTransform: "uppercase",
  },
  rewardsSection: {
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 16,
  },
  rewardsTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 20,
    color: "#FFFFFF",
    marginBottom: 32,
  },
  noRewardsText: {
    fontFamily: "Avenir Next",
    fontWeight: "400",
    fontSize: 14,
    color: "#838485",
    textAlign: "center",
    marginTop: 8,
  },
  rewardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  rewardCard: {
    width: "31%",
    alignItems: "center",
    justifyContent: "center",
  },
  rewardImage: {
    width: 108,
    height: 140,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
  rewardPlaceholder: {
    width: 100,
    height: 100,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  rewardPlaceholderText: {
    color: "#FFFFFF",
    fontSize: 12,
    textAlign: "center",
    padding: 8,
  },
  rewardValue: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 16,
    color: "#FFFFFF",
  },
});
