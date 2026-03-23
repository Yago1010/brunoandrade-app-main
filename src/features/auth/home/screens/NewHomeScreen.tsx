import { Ionicons } from "@expo/vector-icons";
import { useNavigation, type NavigationProp } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import React, { useCallback, useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  Animated,
  Alert,
  Modal,
  Pressable,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import AnimatedReanimated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
  useAnimatedReaction,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { db } from "../../../../app/config/firebase";
import { ASSETS } from "../../../../app/constants/assets";
import type { AuthStackParamList } from "../../../../app/navigation/navigationTypes";
import { imageCache } from "../../../../services/cache/imageCache";
import { protocolCache } from "../../../../services/cache/protocolCache";
import { completedDaysService } from "../../../../services/firebase/completedDaysService";
import { firestoreService } from "../../../../services/firebase/firestoreService";
import {
  protocolService,
  type IProtocol,
} from "../../../../services/firebase/protocolService";
import { rewardService } from "../../../../services/firebase/rewardService";
import { liveActivitiesService } from "../../../../services/liveActivities/liveActivitiesService";
import {
  ensureDailyAlarmScheduled,
  checkIfUserWokeUp,
  markUserWokeUp,
  getTimeUntilDeadline,
  checkIfUserSawFailure,
  markUserSawFailure,
} from "../../../../services/notifications/dailyAlarm";
import { blockedAppsFirestoreService } from "../../../../services/screenTime/blockedAppsFirestoreService";
import { taskTimerService } from "../../../../services/timer/taskTimerService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import { getLocalDateString } from "../../../../utils/dateUtils";

const SCREEN_WIDTH = Dimensions.get("window").width;
const PADDING_HORIZONTAL = 40;
const GAPS_TOTAL = 24;
const AVAILABLE_WIDTH = SCREEN_WIDTH - PADDING_HORIZONTAL - GAPS_TOTAL;
const ALARM_CARD_WIDTH_PX = 164;
const ALARM_CARD_WIDTH_PERCENT = (ALARM_CARD_WIDTH_PX / AVAILABLE_WIDTH) * 100;
const SWIPE_THRESHOLD = 160;

interface SwipeableTaskCardProps {
  protocol: IProtocol;
  isCompleted: boolean;
  hasActiveTimer: boolean;
  displayTime: string;
  imageUrl?: string;
  title: string;
  description: string;
  topPosition: number;
  zIndex: number;
  scale: Animated.AnimatedInterpolation<number>;
  opacity: Animated.AnimatedInterpolation<number>;
  onPress: () => void;
  t: (key: string) => string;
}

const SwipeableTaskCard: React.FC<SwipeableTaskCardProps> = ({
  protocol,
  isCompleted,
  hasActiveTimer,
  displayTime,
  imageUrl,
  title,
  description,
  topPosition,
  zIndex,
  scale,
  opacity,
  onPress,
  t,
}) => {
  const translateX = useSharedValue(0);
  const isSwiped = useSharedValue(false);
  const [isButtonVisible, setIsButtonVisible] = useState(false);
  const [cachedImageUrl, setCachedImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const loadCachedImage = async () => {
      if (imageUrl) {
        const cachedUrl = await imageCache.getCachedImageUrl(imageUrl);
        setCachedImageUrl(cachedUrl);
      } else {
        setCachedImageUrl(null);
      }
    };

    loadCachedImage();
  }, [imageUrl]);

  useAnimatedReaction(
    () => translateX.value,
    (current) => {
      const opacity = current / SWIPE_THRESHOLD;
      runOnJS(setIsButtonVisible)(opacity > 0.1);
    }
  );

  const panGesture = Gesture.Pan()
    .activeOffsetX([10, -10])
    .failOffsetY([-10, 10])
    .onUpdate((e) => {
      if (!isCompleted) {
        if (e.translationX > 0) {
          translateX.value = Math.min(e.translationX, SWIPE_THRESHOLD);
        } else if (isSwiped.value && e.translationX < 0) {
          translateX.value = Math.max(SWIPE_THRESHOLD + e.translationX, 0);
        }
      }
    })
    .onEnd((e) => {
      if (!isCompleted) {
        if (e.translationX > 0 && !isSwiped.value) {
          translateX.value = withSpring(SWIPE_THRESHOLD);
          isSwiped.value = true;
        } else if (isSwiped.value && e.translationX < -SWIPE_THRESHOLD * 0.3) {
          translateX.value = withSpring(0);
          isSwiped.value = false;
        } else if (isSwiped.value) {
          translateX.value = withSpring(SWIPE_THRESHOLD);
        } else {
          translateX.value = withSpring(0);
        }
      }
    });

  const cardAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const buttonAnimatedStyle = useAnimatedStyle(() => {
    const buttonOpacity = translateX.value / SWIPE_THRESHOLD;
    const opacity = Math.max(0, Math.min(1, buttonOpacity));
    return {
      opacity,
    };
  });

  const handleButtonPress = () => {
    if (isButtonVisible) {
      onPress();
      translateX.value = 0;
      isSwiped.value = false;
    }
  };

  return (
    <Animated.View
      style={[
        styles.taskCardWrapper,
        {
          top: topPosition,
          zIndex,
          transform: [{ scale }],
          opacity,
        },
      ]}
    >
      <View style={styles.swipeContainer}>
        {!isCompleted && (
          <AnimatedReanimated.View
            style={[styles.swipeActionButton, buttonAnimatedStyle]}
            pointerEvents={isButtonVisible ? "auto" : "none"}
          >
            <TouchableOpacity
              onPress={handleButtonPress}
              activeOpacity={0.8}
              style={styles.swipeActionButtonTouchable}
              disabled={!isButtonVisible}
            >
              <View style={styles.swipeActionContent}>
                <Ionicons name="checkmark" size={20} color="#010102" />
                <Text style={styles.swipeActionText}>Fazer</Text>
              </View>
            </TouchableOpacity>
          </AnimatedReanimated.View>
        )}

        <GestureDetector gesture={panGesture}>
          <AnimatedReanimated.View
            style={[cardAnimatedStyle, { width: "100%" }]}
          >
            <View
              style={[styles.taskCard, isCompleted && styles.taskCardCompleted]}
            >
              {imageUrl && (
                <Image
                  source={{ uri: cachedImageUrl || imageUrl }}
                  style={styles.taskImage}
                  resizeMode="cover"
                />
              )}
              <View style={styles.taskCardOverlay} />
              <View style={styles.taskCardContent}>
                <View
                  style={[
                    styles.taskTimeBadge,
                    hasActiveTimer && styles.taskTimeBadgeInProgress,
                    isCompleted && styles.taskTimeBadgeCompleted,
                  ]}
                >
                  <Ionicons
                    name={isCompleted ? "checkmark" : "time-outline"}
                    size={12}
                    color="#FFFFFF"
                  />
                  <Text style={styles.taskTimeText}>
                    {isCompleted
                      ? t("common.taskTimer.completedLabel")
                      : displayTime}
                  </Text>
                </View>
                <Text style={styles.taskTitle}>{title}</Text>
                <Text style={styles.taskDescription}>{description}</Text>
                {!isCompleted && (
                  <View style={styles.completedBadge}>
                    {hasActiveTimer ? (
                      <>
                        <Ionicons name="time" size={16} color="#CCCCCC" />
                        <Text
                          style={[styles.completedText, { color: "#CCCCCC" }]}
                        >
                          {t("common.home.status.inProgress")}
                        </Text>
                      </>
                    ) : (
                      <>
                        <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                        <Text style={styles.completedText}>
                          {t("common.home.status.todo")}
                        </Text>
                      </>
                    )}
                  </View>
                )}
              </View>
            </View>
          </AnimatedReanimated.View>
        </GestureDetector>
      </View>
    </Animated.View>
  );
};

export const NewHomeScreen: React.FC = () => {
  const { top } = useSafeAreaInsets();
  const navigation =
    useNavigation<NavigationProp<AuthStackParamList, "TaskTimer">>();
  const { user } = useAuthState();
  const { t } = useI18n();
  const [protocols, setProtocols] = useState<IProtocol[]>([]);
  const [currentDay, setCurrentDay] = useState(1);
  const [balance, setBalance] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<"todo" | "done">("todo");
  const [alarmTime, setAlarmTime] = useState("06:30");
  const [remainingTimes, setRemainingTimes] = useState<Record<string, number>>(
    {}
  );
  const [wokeUpModalVisible, setWokeUpModalVisible] = useState(false);
  const [timeUntilDeadline, setTimeUntilDeadline] = useState(0);
  const [hasWokeUp, setHasWokeUp] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const [hasSeenFailure, setHasSeenFailure] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const scrollY = useRef(new Animated.Value(0)).current;
  const lastHapticIndex = useRef<number | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const previousCompletedTasksRef = useRef<string[]>([]);

  const checkWakeUpStatus = useCallback(async () => {
    if (!user?.id) return;

    try {
      const wokeUp = await checkIfUserWokeUp(user.id);
      const sawFailure = await checkIfUserSawFailure(user.id);
      setHasWokeUp(wokeUp);
      setHasSeenFailure(sawFailure);

      if (!wokeUp && !sawFailure) {
        const userProfile = await firestoreService.getUserProfile(user.id);
        const alarmTimeValue = userProfile?.alarmTime || "06:30";
        setAlarmTime(alarmTimeValue);

        const now = new Date();
        const [alarmHours, alarmMinutes] = alarmTimeValue
          .split(":")
          .map(Number);
        const alarmDate = new Date();
        alarmDate.setHours(alarmHours, alarmMinutes, 0, 0);

        if (now >= alarmDate) {
          const deadline = new Date();
          deadline.setHours(7, 0, 0, 0);

          if (now >= deadline) {
            setIsFailed(true);
            setTimeUntilDeadline(0);
            setWokeUpModalVisible(true);
          } else {
            setWokeUpModalVisible(true);
          }
        }
      }
    } catch (error) {
      console.error("Error checking wake up status:", error);
    }
  }, [user?.id]);

  const loadData = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);

      const cachedProtocols = protocolCache.getProtocols();
      if (cachedProtocols && cachedProtocols.length > 0) {
        setProtocols(cachedProtocols);
        setLoading(false);
      }

      const allProtocols = await protocolService.getAllProtocols();

      protocolCache.saveProtocols(allProtocols);

      if (
        !cachedProtocols ||
        JSON.stringify(cachedProtocols) !== JSON.stringify(allProtocols)
      ) {
        setProtocols(allProtocols);
      }

      const day = await completedDaysService.getCurrentDay(user.id);
      setCurrentDay(day);

      const completedDaysData = await completedDaysService.getCompletedDays(
        user.id
      );
      const today = getLocalDateString();
      const todayData = completedDaysData?.completedDays[today];
      if (todayData) {
        const newCompletedTasks = todayData.completedTasks;
        setCompletedTasks(newCompletedTasks);
        previousCompletedTasksRef.current = newCompletedTasks;

        if (
          newCompletedTasks.length > 0 &&
          !todayData.earnedRewardId &&
          !todayData.baseRewardId
        ) {
          const nextReward = await rewardService.getNextRewardForUser(user.id);
          if (nextReward) {
            await completedDaysService.saveBaseReward(
              user.id,
              today,
              nextReward.id
            );
          }
        }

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

              await rewardService.grantRewardToUser(rewardToGrant.id, user.id);
              await completedDaysService.saveEarnedReward(
                user.id,
                today,
                rewardToGrant.id
              );
              await firestoreService.incrementUserBalance(
                user.id,
                rewardToGrant.value
              );
            }
          }
        }
      }

      const userProfile = await firestoreService.getUserProfile(user.id);
      setBalance(userProfile?.balance || 0);
      const alarmTimeValue = userProfile?.alarmTime || "06:30";
      setAlarmTime(alarmTimeValue);

      await checkWakeUpStatus();
    } catch (error) {
      console.error("Error loading home data:", error);
    } finally {
      setLoading(false);
    }
  }, [user?.id, checkWakeUpStatus]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    lastHapticIndex.current = null;
  }, [selectedTab]);

  useEffect(() => {
    if (user?.id) {
      const activeTimers = taskTimerService.getAllActiveTimers();
      if (activeTimers.length > 0) {
        blockedAppsFirestoreService.applyStoredShield(user.id).catch(() => {});
      }

      ensureDailyAlarmScheduled(user.id).catch(() => {});
    }
  }, [user?.id]);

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
            const newCompletedTasks = todayData.completedTasks;
            const previousTasks = previousCompletedTasksRef.current;

            if (
              JSON.stringify([...previousTasks].sort()) !==
              JSON.stringify([...newCompletedTasks].sort())
            ) {
              setCompletedTasks(newCompletedTasks);
              previousCompletedTasksRef.current = newCompletedTasks;
              setRefreshKey((prev: number) => prev + 1);
              await loadData();
            } else {
              setCompletedTasks(newCompletedTasks);
            }

            if (
              newCompletedTasks.length > 0 &&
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
              }
            }

            if (todayData && !todayData.earnedRewardId) {
              const allProtocols = await protocolService.getAllProtocols();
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

                  await rewardService.grantRewardToUser(
                    rewardToGrant.id,
                    user.id
                  );
                  await completedDaysService.saveEarnedReward(
                    user.id,
                    today,
                    rewardToGrant.id
                  );
                  await firestoreService.incrementUserBalance(
                    user.id,
                    rewardToGrant.value
                  );
                }
              }
            }
          }

          const day = await completedDaysService.getCurrentDay(user.id);
          setCurrentDay(day);
        } catch {
          //Silently fail
        }
      }
    };

    const unsubscribe = navigation.addListener("focus", async () => {
      if (user?.id) {
        try {
          await performSync();
        } catch {
          //Silently fail
        }
      }

      loadData();
      const activeTimers = taskTimerService.getAllActiveTimers();
      try {
        await taskTimerService.processExpiredTimers();
      } catch {}
      if (activeTimers.length === 0 && liveActivitiesService.isAvailable()) {
        try {
          await liveActivitiesService.endTimerActivity();
        } catch {
          //Silently ignore - activity may already be ended
        }
      }
      if (user?.id) {
        try {
          const userProfile = await firestoreService.getUserProfile(user.id);
          if (userProfile?.alarmTime) {
            setAlarmTime(userProfile.alarmTime);
          } else {
            setAlarmTime("06:30");
          }
        } catch (error) {
          console.error("Error loading alarm time:", error);
        }

        ensureDailyAlarmScheduled(user.id).catch(() => {});

        await checkWakeUpStatus();
      }
    });

    const syncInterval = setInterval(() => {
      performSync();
    }, 2000);

    return () => {
      unsubscribe();
      clearInterval(syncInterval);
    };
  }, [navigation, loadData, user?.id, checkWakeUpStatus]);

  useEffect(() => {
    if (wokeUpModalVisible && !hasWokeUp && !hasSeenFailure) {
      const updateTimer = () => {
        const remaining = getTimeUntilDeadline(alarmTime);
        setTimeUntilDeadline(remaining);

        if (remaining <= 0 && !isFailed) {
          setIsFailed(true);
          if (user?.id) {
            markUserSawFailure(user.id).catch((error) => {
              console.error("Error marking saw failure:", error);
            });
          }
          if (timerIntervalRef.current) {
            clearInterval(timerIntervalRef.current);
            timerIntervalRef.current = null;
          }
        }
      };

      updateTimer();
      timerIntervalRef.current = setInterval(updateTimer, 1000);

      return () => {
        if (timerIntervalRef.current) {
          clearInterval(timerIntervalRef.current);
          timerIntervalRef.current = null;
        }
      };
    }
  }, [
    wokeUpModalVisible,
    hasWokeUp,
    hasSeenFailure,
    alarmTime,
    isFailed,
    user?.id,
  ]);

  useEffect(() => {
    if (isFailed && user?.id) {
      const resetDay = async () => {
        try {
          const completedDaysData = await completedDaysService.getCompletedDays(
            user.id
          );
          if (completedDaysData) {
            const docRef = doc(db, "completedDays", user.id);
            await setDoc(
              docRef,
              {
                currentDay: 1,
                updatedAt: serverTimestamp(),
              },
              { merge: true }
            );
            setCurrentDay(1);
          }
        } catch (error) {
          console.error("Error resetting day:", error);
        }
      };
      resetDay();
    }
  }, [isFailed, user?.id]);

  useEffect(() => {
    const updateRemainingTimes = () => {
      const newRemainingTimes: Record<string, number> = {};

      protocols.forEach((protocol) => {
        const activeTimer = taskTimerService.getActiveTimerForProtocol(
          protocol.id
        );
        if (activeTimer && taskTimerService.isTimerStillActive(activeTimer)) {
          const remaining = taskTimerService.getRemainingTime(activeTimer);
          newRemainingTimes[protocol.id] = remaining;

          if (liveActivitiesService.isAvailable() && activeTimer.activityId) {
            liveActivitiesService.updateTimerActivity(remaining, protocol.id);
          }
        }
      });

      setRemainingTimes(newRemainingTimes);
    };

    updateRemainingTimes();

    const interval = setInterval(() => {
      updateRemainingTimes();
    }, 1000);

    return () => clearInterval(interval);
  }, [protocols]);

  const isAfter23h = useCallback((): boolean => {
    const now = new Date();
    const hours = now.getHours();
    return hours >= 23;
  }, []);

  const handleTaskPress = useCallback(
    (protocol: IProtocol) => {
      if (!hasWokeUp) {
        checkWakeUpStatus();
        return;
      }

      if (isAfter23h()) {
        Alert.alert(
          t("common.home.tasksBlocked.titleAfter23h") || "Tarefas Bloqueadas",
          t("common.home.tasksBlocked.messageAfter23h") ||
            "As tarefas estão bloqueadas após 23h. Você poderá fazer tarefas novamente a partir de 00:00.",
          [{ text: "OK" }]
        );
        return;
      }

      if (protocol.isDaily) {
        navigation.navigate("DailyJournal", { protocol });
      } else {
        navigation.navigate("TaskTimer", { protocol });
      }
    },
    [navigation, isAfter23h, t, hasWokeUp, checkWakeUpStatus]
  );

  const handleWokeUp = useCallback(async () => {
    if (!user?.id) return;

    try {
      await markUserWokeUp(user.id);
      setHasWokeUp(true);
      setWokeUpModalVisible(false);
      setIsFailed(false);
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    } catch (error) {
      console.error("Error marking woke up:", error);
      Alert.alert(
        "Erro",
        "Não foi possível marcar que você acordou. Tente novamente."
      );
    }
  }, [user?.id]);

  const renderHighlightedText = useCallback(
    (text: string, highlightKeys: string[]) => {
      const day1Text = t("home.wakeUpModal.day1");
      const wokeUpOnTimeText = t("home.wakeUpModal.wokeUpOnTime");

      let processedText = text.replace(/{day1}/g, day1Text);
      processedText = processedText.replace(
        /{wokeUpOnTime}/g,
        wokeUpOnTimeText
      );

      const highlights: { start: number; end: number; text: string }[] = [];

      const day1Index = processedText.indexOf(day1Text);
      if (day1Index !== -1 && highlightKeys.includes("day1")) {
        highlights.push({
          start: day1Index,
          end: day1Index + day1Text.length,
          text: day1Text,
        });
      }

      const wokeUpIndex = processedText.indexOf(wokeUpOnTimeText);
      if (wokeUpIndex !== -1 && highlightKeys.includes("wokeUpOnTime")) {
        highlights.push({
          start: wokeUpIndex,
          end: wokeUpIndex + wokeUpOnTimeText.length,
          text: wokeUpOnTimeText,
        });
      }

      highlights.sort((a, b) => a.start - b.start);

      const parts: React.ReactNode[] = [];
      let currentIndex = 0;

      highlights.forEach((highlight) => {
        if (currentIndex < highlight.start) {
          const textBefore = processedText.substring(
            currentIndex,
            highlight.start
          );
          if (textBefore) {
            parts.push(
              <Text key={`text-${currentIndex}`} style={{ color: "#FFFFFF" }}>
                {textBefore}
              </Text>
            );
          }
        }
        parts.push(
          <Text
            key={`highlight-${highlight.start}`}
            style={styles.modalHighlightText}
          >
            {highlight.text}
          </Text>
        );
        currentIndex = highlight.end;
      });

      if (currentIndex < processedText.length) {
        const textAfter = processedText.substring(currentIndex);
        if (textAfter) {
          parts.push(
            <Text key={`text-${currentIndex}`} style={{ color: "#FFFFFF" }}>
              {textAfter}
            </Text>
          );
        }
      }

      if (highlights.length === 0) {
        return <Text style={styles.modalDescription}>{processedText}</Text>;
      }

      return <Text style={styles.modalDescription}>{parts}</Text>;
    },
    [t]
  );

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

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleBalancePress = () => {
    navigation.navigate("Marketplace" as never);
  };

  const handleAlarmPress = () => {
    navigation.navigate("AlarmTimeEdit" as never);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ImageBackground
          source={ASSETS.prePaywall.background}
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          <View style={styles.backgroundOverlay} />
          <Text style={styles.loadingText}>{t("common.home.loading")}</Text>
        </ImageBackground>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ImageBackground
        source={ASSETS.prePaywall.background}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.backgroundOverlay} />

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

          <View style={styles.dayRow}>
            <Text style={styles.dayNumber}>
              {t("common.home.dayFormat", { day: currentDay })}
            </Text>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="chevron-back" size={16} color="#000000" />
            </TouchableOpacity>
          </View>

          <View style={styles.descriptionRow}>
            <Text style={styles.daySubtitle}>{t("common.home.subtitle")} </Text>
          </View>

          <View style={styles.statusCardsContainer}>
            <TouchableOpacity
              style={
                selectedTab === "todo"
                  ? styles.statusCardWhite
                  : styles.statusCardGray
              }
              onPress={() => setSelectedTab("todo")}
            >
              <Text
                style={
                  selectedTab === "todo"
                    ? styles.statusCardTextBlack
                    : styles.statusCardTextWhite
                }
              >
                {t("common.home.tabs.todo")}{" "}
                {protocols.length - completedTasks.length}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={
                selectedTab === "done"
                  ? styles.statusCardWhite
                  : styles.statusCardGray
              }
              onPress={() => setSelectedTab("done")}
            >
              <Text
                style={
                  selectedTab === "done"
                    ? styles.statusCardTextBlack
                    : styles.statusCardTextWhite
                }
              >
                {t("common.home.tabs.done")} {completedTasks.length}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.statusCardAlarm,
                { width: `${ALARM_CARD_WIDTH_PERCENT}%` },
              ]}
              onPress={handleAlarmPress}
            >
              <Ionicons name="alarm-outline" size={16} color="#FFFFFF" />
              <Text style={styles.statusCardTextWhite}>{alarmTime}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Animated.ScrollView
          key={refreshKey}
          style={styles.tasksScrollView}
          contentContainerStyle={[
            styles.tasksScrollContent,
            {
              height: (() => {
                const filteredProtocols =
                  selectedTab === "todo"
                    ? protocols.filter((p) => !completedTasks.includes(p.id))
                    : protocols.filter((p) => completedTasks.includes(p.id));
                return filteredProtocols.length > 0
                  ? 16 + filteredProtocols.length * (180 + 16) + 100
                  : "auto";
              })(),
            },
          ]}
          showsVerticalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            {
              useNativeDriver: false,
              listener: (event: {
                nativeEvent: { contentOffset: { y: number } };
              }) => {
                const offsetY = event.nativeEvent.contentOffset.y;
                const filteredProtocols =
                  selectedTab === "todo"
                    ? protocols.filter((p) => !completedTasks.includes(p.id))
                    : protocols.filter((p) => completedTasks.includes(p.id));

                if (filteredProtocols.length === 0) return;

                const CARD_HEIGHT = 180;
                const CARD_MARGIN = 16;
                const CARD_TOTAL_HEIGHT = CARD_HEIGHT + CARD_MARGIN;

                const currentIndex = Math.round(
                  (offsetY + CARD_TOTAL_HEIGHT / 2) / CARD_TOTAL_HEIGHT
                );

                if (
                  currentIndex >= 0 &&
                  currentIndex < filteredProtocols.length &&
                  lastHapticIndex.current !== currentIndex
                ) {
                  lastHapticIndex.current = currentIndex;
                  try {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  } catch {}
                }
              },
            }
          )}
          scrollEventThrottle={16}
        >
          {(() => {
            const filteredProtocols =
              selectedTab === "todo"
                ? protocols.filter((p) => !completedTasks.includes(p.id))
                : protocols.filter((p) => completedTasks.includes(p.id));

            if (filteredProtocols.length === 0) {
              return (
                <Text style={styles.noTasksText}>
                  {t("common.home.noTasks")}
                </Text>
              );
            }

            return filteredProtocols.map((protocol, index) => {
              const isCompleted = completedTasks.includes(protocol.id);
              const hasActiveTimer = taskTimerService.hasActiveTimer(
                protocol.id
              );
              const remainingTime = remainingTimes[protocol.id];
              const displayTime =
                hasActiveTimer && remainingTime !== undefined
                  ? formatTime(remainingTime)
                  : protocol.time;

              const CARD_HEIGHT = 180;
              const CARD_MARGIN = 16;
              const CARD_TOTAL_HEIGHT = CARD_HEIGHT + CARD_MARGIN;

              const currentCardInputRange = [
                index * CARD_TOTAL_HEIGHT,
                (index + 1) * CARD_TOTAL_HEIGHT,
              ];

              const topPosition = 16 + index * CARD_TOTAL_HEIGHT;

              const scale = scrollY.interpolate({
                inputRange: currentCardInputRange,
                outputRange: [1, 0.9],
                extrapolate: "clamp",
              });

              const opacity = scrollY.interpolate({
                inputRange: currentCardInputRange,
                outputRange: [1, 0],
                extrapolate: "clamp",
              });

              const zIndex = filteredProtocols.length - index;

              return (
                <SwipeableTaskCard
                  key={protocol.id}
                  protocol={protocol}
                  isCompleted={isCompleted}
                  hasActiveTimer={hasActiveTimer}
                  displayTime={displayTime}
                  imageUrl={protocol.imageUrl}
                  title={protocol.title}
                  description={protocol.description}
                  topPosition={topPosition}
                  zIndex={zIndex}
                  scale={scale}
                  opacity={opacity}
                  onPress={() => handleTaskPress(protocol)}
                  t={t}
                />
              );
            });
          })()}
        </Animated.ScrollView>
      </ImageBackground>

      <Modal
        visible={wokeUpModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!isFailed) {
            setWokeUpModalVisible(false);
          }
        }}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => {
            if (!isFailed) {
              setWokeUpModalVisible(false);
            }
          }}
        >
          <View style={styles.modalBlurContainer}>
            <LinearGradient
              colors={[
                "rgba(15, 15, 15, 0.98)",
                "rgba(10, 10, 10, 0.99)",
                "rgba(15, 15, 15, 0.98)",
              ]}
              locations={[0, 0.5, 1]}
              style={styles.modalContainer}
            >
              <View style={styles.modalGlassOverlay} />
              <View style={styles.modalGlassOverlay2} />
              <View style={styles.modalGlassOverlay3} />
              <View style={styles.modalContent}>
                {hasSeenFailure && !hasWokeUp ? (
                  <>
                    <View style={styles.modalIconContainer}>
                      <Ionicons name="close-circle" size={64} color="#E53430" />
                    </View>
                    <Text style={styles.modalTitle}>
                      {t("home.wakeUpModal.failureTitle")}
                    </Text>
                    <View style={styles.modalDescription}>
                      {renderHighlightedText(
                        t("home.wakeUpModal.infoMessage"),
                        ["day1"]
                      )}
                    </View>
                    <TouchableOpacity
                      style={[styles.modalButton, styles.modalButtonPrimary]}
                      onPress={() => {
                        setWokeUpModalVisible(false);
                      }}
                    >
                      <Text style={styles.modalButtonTextPrimary}>
                        {t("home.wakeUpModal.buttonUnderstood")}
                      </Text>
                    </TouchableOpacity>
                  </>
                ) : isFailed ? (
                  <>
                    <View style={styles.modalIconContainer}>
                      <Ionicons name="close-circle" size={64} color="#E53430" />
                    </View>
                    <Text style={styles.modalTitle}>
                      {t("home.wakeUpModal.failureTitle")}
                    </Text>
                    <View style={styles.modalDescription}>
                      {renderHighlightedText(
                        t("home.wakeUpModal.failureMessage"),
                        ["day1", "wokeUpOnTime"]
                      )}
                    </View>
                    <TouchableOpacity
                      style={[styles.modalButton, styles.modalButtonPrimary]}
                      onPress={async () => {
                        if (user?.id) {
                          await markUserSawFailure(user.id);
                        }
                        setWokeUpModalVisible(false);
                        setIsFailed(false);
                        setHasSeenFailure(true);
                        await loadData();
                      }}
                    >
                      <Text style={styles.modalButtonTextPrimary}>
                        {t("home.wakeUpModal.buttonUnderstood")}
                      </Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <View style={styles.modalIconContainer}>
                      <Ionicons name="alarm" size={64} color="#FFFFFF" />
                    </View>
                    <Text style={styles.modalTitle}>
                      {t("home.wakeUpModal.title")}
                    </Text>
                    <Text style={styles.modalTimer}>
                      {Math.floor(timeUntilDeadline / 3600)
                        .toString()
                        .padStart(2, "0")}
                      :
                      {Math.floor((timeUntilDeadline % 3600) / 60)
                        .toString()
                        .padStart(2, "0")}
                      :{(timeUntilDeadline % 60).toString().padStart(2, "0")}
                    </Text>
                    <View style={styles.modalDescription}>
                      {renderHighlightedText(
                        t("home.wakeUpModal.timerDescription"),
                        ["day1"]
                      )}
                    </View>
                    <TouchableOpacity
                      style={[styles.modalButton, styles.modalButtonPrimary]}
                      onPress={handleWokeUp}
                    >
                      <Text style={styles.modalButtonTextPrimary}>
                        {t("home.wakeUpModal.buttonWokeUp")}
                      </Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </LinearGradient>
          </View>
        </Pressable>
      </Modal>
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
  tasksScrollView: {
    flex: 1,
  },
  tasksScrollContent: {
    paddingTop: 16,
    paddingBottom: 100,
    position: "relative",
    minHeight: "100%",
  },
  taskCardWrapper: {
    position: "absolute",
    left: 20,
    right: 20,
  },
  swipeContainer: {
    flexDirection: "row",
    alignItems: "center",
    overflow: "visible",
    position: "relative",
  },
  loadingText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 50,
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
  dayRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  dayNumber: {
    fontFamily: "AtkinsonHyperlegible_700Bold",
    fontWeight: "700",
    fontStyle: "normal",
    fontSize: 54,
    letterSpacing: -4.32,
    color: "#FFFFFF",
  },
  backButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  descriptionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  daySubtitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 14,
    color: "#CCCCCC",
  },
  statusCardsContainer: {
    flexDirection: "row",
    marginBottom: 24,
    gap: 12,
    alignItems: "flex-end",
    marginTop: -16,
  },
  statusCardWhite: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 0,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
    flex: 1,
    minWidth: 0,
    height: 36,
  },
  statusCardGray: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 0,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
    flex: 1,
    minWidth: 0,
    height: 36,
  },
  statusCardAlarm: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0B0F17",
    borderWidth: 1,
    borderColor: "#333333",
    paddingHorizontal: 0,
    paddingVertical: 8,
    borderRadius: 3,
    gap: 6,
    height: 50,
    minWidth: 0,
  },
  statusCardTextBlack: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 14,
    letterSpacing: 0,
    color: "#000000",
  },
  statusCardTextWhite: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 14,
    letterSpacing: 0,
    color: "#FFFFFF",
  },
  noTasksText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 40,
    opacity: 0.6,
  },
  taskCard: {
    width: "100%",
    height: 180,
    backgroundColor: "#1A1A1A",
    borderRadius: 7,
    overflow: "hidden",
    position: "relative",
    opacity: 1,
  },
  taskCardCompleted: {
    opacity: 0.6,
  },
  taskImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
  },
  taskCardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0)",
  },
  taskCardContent: {
    padding: 16,
    flex: 1,
    position: "relative",
    zIndex: 1,
  },
  taskTimeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EB483F80",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: "flex-start",
    marginBottom: 12,
    gap: 4,
  },
  taskTimeBadgeInProgress: {
    backgroundColor: "#0084FF",
  },
  taskTimeBadgeCompleted: {
    backgroundColor: "#0084FF",
  },
  taskTimeText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 12,
    letterSpacing: 0,
    color: "#FFFFFF",
  },
  taskTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 32,
    letterSpacing: 0,
    color: "#FFFFFF",
    marginBottom: 0,
  },
  taskDescription: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 14,
    letterSpacing: 0,
    color: "#CCCCCC",
    marginTop: 4,
    marginBottom: 8,
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 4,
  },
  completedText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 12,
    color: "#FFFFFF",
  },
  swipeActionButton: {
    position: "absolute",
    left: 5,
    top: 52.5,
    width: 140,
    height: 75,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 7,
    borderWidth: 3,
    borderColor: "#010102",
    zIndex: 10,
  },
  swipeActionButtonTouchable: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  swipeActionContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  swipeActionText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 20,
    letterSpacing: 0,
    color: "#010102",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBlurContainer: {
    borderRadius: 20,
    overflow: "hidden",
    width: "90%",
    maxWidth: 380,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 20,
    position: "relative",
  },
  modalContainer: {
    borderRadius: 20,
    width: "100%",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    position: "relative",
    overflow: "hidden",
    zIndex: 1,
  },
  modalGlassOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 20,
    zIndex: 1,
  },
  modalGlassOverlay2: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 20,
    zIndex: 1,
  },
  modalGlassOverlay3: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 20,
    zIndex: 1,
  },
  modalContent: {
    padding: 24,
    width: "100%",
    position: "relative",
    zIndex: 1,
  },
  modalIconContainer: {
    marginBottom: 16,
    alignItems: "center",
  },
  modalTitle: {
    fontFamily: "Avenir Next",
    fontSize: 24,
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 24,
  },
  modalTimer: {
    fontFamily: "Avenir Next",
    fontSize: 48,
    fontWeight: "700",
    color: "#E53430",
    textAlign: "center",
    marginBottom: 16,
    letterSpacing: 2,
  },
  modalDescription: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "400",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 16,
  },
  modalHighlightText: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  modalButtonsRow: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  modalButton: {
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 56,
  },
  modalButtonPrimary: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  modalButtonSecondary: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  modalButtonText: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "center",
  },
  modalButtonTextPrimary: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
    textAlign: "center",
  },
  modalButtonTextSecondary: {
    color: "#000000",
  },
});
