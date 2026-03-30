import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  AppState,
  Dimensions,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ASSETS } from "../../../../app/constants/assets";
import { storage } from "../../../../app/config/mmkv";
import { completedDaysService } from "../../../../services/firebase/completedDaysService";
import { firestoreService } from "../../../../services/firebase/firestoreService";
import {
  protocolService,
  type IProtocol,
} from "../../../../services/firebase/protocolService";
import { liveActivitiesService } from "../../../../services/liveActivities/liveActivitiesService";
import { blockedAppsFirestoreService } from "../../../../services/screenTime/blockedAppsFirestoreService";
import { screenTimeService } from "../../../../services/screenTime/ScreenTimeService";
import { taskTimerService } from "../../../../services/timer/taskTimerService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import { getLocalDateString } from "../../../../utils/dateUtils";
import { CircularTimer } from "../components/CircularTimer";

interface TaskTimerScreenParams {
  protocol: IProtocol;
}

const SCREEN_WIDTH = Dimensions.get("window").width;
const TIMER_SIZE = SCREEN_WIDTH * 0.7;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const TaskTimerScreen: React.FC = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();
  const { user } = useAuthState();
  const { t } = useI18n();
  const { protocol } = (route.params as TaskTimerScreenParams) || {};

  const [isRunning, setIsRunning] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [currentDay, setCurrentDay] = useState(1);
  const [balance, setBalance] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const appState = useRef(AppState.currentState);
  const notificationIdRef = useRef<string | null>(null);
  const isCompletingRef = useRef(false);
  const appsWereBlockedRef = useRef(false);

  useEffect(() => {
    const loadData = async () => {
      if (!user?.id || !protocol) return;

      try {
        const day = await completedDaysService.getCurrentDay(user.id);
        setCurrentDay(day);

        const userProfile = await firestoreService.getUserProfile(user.id);
        setBalance(userProfile?.balance || 0);
      } catch (error) {
        console.error("Error loading header data:", error);
      }
    };

    loadData();

    const restoreTimer = async () => {
      if (protocol?.id) {
        const activeTimer = taskTimerService.getActiveTimerForProtocol(
          protocol.id
        );

        if (activeTimer && taskTimerService.isTimerStillActive(activeTimer)) {
          const timeInSeconds = parseTimeToSeconds(protocol.time || "00:00");
          setTotalTime(timeInSeconds);
          const remaining = taskTimerService.getRemainingTime(activeTimer);
          setRemainingTime(remaining);
          setIsRunning(true);
          notificationIdRef.current = activeTimer.notificationId;
          hasScheduledNotifications.current = true;

          if (
            (protocol.needFocus === true || protocol.isSleepMode === true) &&
            user?.id
          ) {
            try {
              if (screenTimeService.isAvailable()) {
                const selectionJSON =
                  await blockedAppsFirestoreService.loadBlockedSelection(
                    user.id
                  );

                if (selectionJSON) {
                  await screenTimeService.blockAppsForFocusSession(
                    selectionJSON
                  );
                  appsWereBlockedRef.current = true;
                } else {
                  appsWereBlockedRef.current = false;
                }
              } else {
                appsWereBlockedRef.current = false;
              }
            } catch {
              appsWereBlockedRef.current = false;
            }
          } else {
            appsWereBlockedRef.current = false;
          }

          if (liveActivitiesService.isAvailable()) {
            if (activeTimer.activityId) {
              liveActivitiesService.setActivityId(activeTimer.activityId);
            } else {
              try {
                const activityId =
                  await liveActivitiesService.startTimerActivity(
                    protocol.id,
                    protocol.title || "Timer",
                    timeInSeconds,
                    remaining,
                    activeTimer.startTime
                  );
                if (activityId) {
                  taskTimerService.saveActiveTimer({
                    ...activeTimer,
                    activityId,
                  });

                  const { backgroundTimerService } =
                    await import("../../../../services/background/backgroundTimerService");
                  await backgroundTimerService.scheduleUpdatesForTimer(
                    timeInSeconds
                  );
                }
              } catch {}
            }
          }
        } else if (protocol.time) {
          const timeInSeconds = parseTimeToSeconds(protocol.time);
          setTotalTime(timeInSeconds);
          setRemainingTime(timeInSeconds);
          setIsRunning(false);
          hasScheduledNotifications.current = false;
        }
      }
    };

    restoreTimer();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (notificationIdRef.current) {
        Notifications.cancelScheduledNotificationAsync(
          notificationIdRef.current
        );
      }
    };
  }, [protocol, user?.id]);

  const handleTimerComplete = React.useCallback(async () => {
    if (!user?.id || !protocol || isCompletingRef.current) return;

    isCompletingRef.current = true;

    if (appsWereBlockedRef.current) {
      try {
        await screenTimeService.unblockAppsAfterFocusSession();
        appsWereBlockedRef.current = false;
      } catch {}
    }

    if (liveActivitiesService.isAvailable()) {
      try {
        await liveActivitiesService.endTimerActivity();
      } catch {
        //Silently ignore - activity may already be ended
      }
    }

    if (notificationIdRef.current) {
      try {
        await Notifications.cancelScheduledNotificationAsync(
          notificationIdRef.current
        );
      } catch {}
      notificationIdRef.current = null;
    }

    taskTimerService.clearActiveTimer(protocol.id);

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: protocol.title || "Tarefa",
          body: t("common.taskTimer.completed"),
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
          data: {
            protocolId: protocol.id,
            userId: user?.id || "",
            action: "completeTask",
          },
        },
        trigger: null,
      });
    } catch {}

    const today = getLocalDateString();
    const yesterday = getLocalDateString(
      new Date(Date.now() - 24 * 60 * 60 * 1000)
    );

    let startDate = today;
    try {
      const todayInCourseTasks = await completedDaysService.getInCourseTasks(
        user.id,
        today
      );
      const yesterdayInCourseTasks =
        await completedDaysService.getInCourseTasks(user.id, yesterday);

      const inCourseTask =
        todayInCourseTasks.find((t) => t.protocolId === protocol.id) ||
        yesterdayInCourseTasks.find((t) => t.protocolId === protocol.id);

      if (inCourseTask) {
        startDate = inCourseTask.startDate;
      }
    } catch {}

    try {
      const allProtocols = await protocolService.getAllProtocols();
      const allProtocolIds = allProtocols.map((p) => p.id);

      await completedDaysService.completeTask(
        user.id,
        startDate,
        protocol.id,
        allProtocolIds
      );

      try {
        await completedDaysService.removeInCourseTask(
          user.id,
          startDate,
          protocol.id
        );
      } catch {}

      navigation.navigate("Home" as never);
    } catch (error) {
      console.error("Error completing task:", error);
      try {
        const today = getLocalDateString();
        const key = `localCompletedTasks_${today}`;
        const existing = storage.getString(key);
        const tasks: string[] = existing ? JSON.parse(existing) : [];
        if (!tasks.includes(protocol.id)) {
          tasks.push(protocol.id);
          storage.set(key, JSON.stringify(tasks));
        }
      } catch {}
      navigation.navigate("Home" as never);
    } finally {
      isCompletingRef.current = false;
    }
  }, [user?.id, protocol, navigation, t]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextAppState) => {
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (isRunning && protocol) {
      intervalRef.current = setInterval(() => {
        const activeTimer = taskTimerService.getActiveTimerForProtocol(
          protocol.id
        );

        if (activeTimer) {
          const elapsed = Math.floor(
            (Date.now() - activeTimer.startTime) / 1000
          );
          const calculatedRemaining = activeTimer.totalTime - elapsed;
          const newRemaining = Math.max(0, calculatedRemaining);

          setRemainingTime(newRemaining);

          if (liveActivitiesService.isAvailable()) {
            liveActivitiesService.updateTimerActivity(
              newRemaining,
              protocol.id
            );
          }

          if (calculatedRemaining <= 0 && isRunning) {
            setIsRunning(false);
            if (liveActivitiesService.isAvailable()) {
              liveActivitiesService.endTimerActivity().catch(() => {});
            }
            setTimeout(() => {
              handleTimerComplete();
            }, 100);
          }
        } else {
          setIsRunning(false);
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, protocol, handleTimerComplete]);

  const hasScheduledNotifications = useRef(false);
  const notificationScheduledRef = useRef<string | null>(null);

  useEffect(() => {
    if (
      isRunning &&
      totalTime > 0 &&
      protocol &&
      !hasScheduledNotifications.current
    ) {
      const activeTimer = taskTimerService.getActiveTimerForProtocol(
        protocol.id
      );

      const isNewStart = activeTimer && !activeTimer.notificationId;
      const isAlreadyScheduled =
        notificationScheduledRef.current === protocol.id;

      if (isNewStart && !isAlreadyScheduled) {
        hasScheduledNotifications.current = true;
        notificationScheduledRef.current = protocol.id;

        const scheduleNotifications = async () => {
          try {
            const { status } = await Notifications.getPermissionsAsync();
            if (status !== "granted") {
              await Notifications.requestPermissionsAsync();
            }

            const currentTimer = taskTimerService.getActiveTimerForProtocol(
              protocol.id
            );

            if (!currentTimer) {
              return;
            }

            const timeElapsed = Math.floor(
              (Date.now() - currentTimer.startTime) / 1000
            );
            const safeTimeElapsed = Math.max(0, timeElapsed);

            const timeRemaining =
              safeTimeElapsed < 1
                ? currentTimer.totalTime
                : Math.max(0, currentTimer.totalTime - safeTimeElapsed);

            if (timeRemaining >= 1 && timeRemaining <= 86400) {
              try {
                const notificationId =
                  await Notifications.scheduleNotificationAsync({
                    content: {
                      title: protocol.title || "Timer",
                      body: t("common.taskTimer.completed"),
                      sound: true,
                      priority: Notifications.AndroidNotificationPriority.HIGH,
                      data: {
                        protocolId: protocol.id,
                        userId: user?.id || "",
                        action: "completeTask",
                      },
                    },
                    trigger: {
                      type: Notifications.SchedulableTriggerInputTypes
                        .TIME_INTERVAL,
                      seconds: timeRemaining,
                    },
                  });

                notificationIdRef.current = notificationId;

                taskTimerService.saveActiveTimer({
                  ...currentTimer,
                  notificationId,
                  userId: user?.id || currentTimer.userId || "",
                });
              } catch {}
            }
          } catch {
            hasScheduledNotifications.current = false;
            notificationScheduledRef.current = null;
          }
        };

        scheduleNotifications();
      } else if (activeTimer?.notificationId) {
        notificationIdRef.current = activeTimer.notificationId;
        hasScheduledNotifications.current = true;
        notificationScheduledRef.current = protocol.id;
      }
    }

    if (!isRunning) {
      hasScheduledNotifications.current = false;
      notificationScheduledRef.current = null;
    }
  }, [isRunning, totalTime, protocol, user?.id, t]);

  const parseTimeToSeconds = (timeString: string): number => {
    const parts = timeString.split(":");
    if (parts.length === 2) {
      const hours = parseInt(parts[0], 10);
      const minutes = parseInt(parts[1], 10);

      if (hours === 0) {
        return minutes * 60;
      }
      return hours * 3600 + minutes * 60;
    }
    if (parts.length === 3) {
      const hours = parseInt(parts[0], 10);
      const minutes = parseInt(parts[1], 10);
      const seconds = parseInt(parts[2], 10);
      return hours * 3600 + minutes * 60 + seconds;
    }
    return 0;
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

  const handleBalancePress = () => {
    navigation.navigate("Marketplace" as never);
  };

  const handleStart = async () => {
    if (!protocol || !user?.id) return;

    const timeInSeconds = parseTimeToSeconds(protocol.time);

    const now = new Date();
    const currentHour = now.getHours();

    const totalSeconds = timeInSeconds;
    const endTime = new Date(now.getTime() + totalSeconds * 1000);
    const endHour = endTime.getHours();
    const endMinute = endTime.getMinutes();

    if (endHour > 23 || (endHour === 23 && endMinute > 0)) {
      Alert.alert(
        t("common.home.tasksBlocked.title") || "Tarefa Bloqueada",
        t("common.home.tasksBlocked.message") ||
          "Esta tarefa não pode ser iniciada pois terminaria após 23:00. Você não tem tempo suficiente para concluí-la antes do limite. As tarefas devem ser concluídas até 23:00.",
        [{ text: "OK" }]
      );
      return;
    }

    if (currentHour >= 23) {
      Alert.alert(
        t("common.home.tasksBlocked.titleAfter23h") || "Tarefas Bloqueadas",
        t("common.home.tasksBlocked.messageAfter23h") ||
          "As tarefas estão bloqueadas após 23h. Você poderá fazer tarefas novamente a partir de 00:00.",
        [{ text: "OK" }]
      );
      return;
    }

    taskTimerService.saveActiveTimer({
      protocolId: protocol.id,
      startTime: Date.now(),
      totalTime: timeInSeconds,
      notificationId: null,
      userId: user.id,
    });

    try {
      await taskTimerService.startTaskTimer(
        user.id,
        protocol.id,
        timeInSeconds
      );
    } catch {}

    if (protocol.isSleepMode === true) {
      try {
        const today = getLocalDateString();
        await completedDaysService.markSleepModeStarted(user.id, today);
      } catch {}
    }

    if (protocol.needFocus === true || protocol.isSleepMode === true) {
      try {
        if (screenTimeService.isAvailable()) {
          const selectionJSON =
            await blockedAppsFirestoreService.loadBlockedSelection(user.id);

          if (selectionJSON) {
            await screenTimeService.blockAppsForFocusSession(selectionJSON);
            appsWereBlockedRef.current = true;
          } else {
            appsWereBlockedRef.current = false;
          }
        } else {
          appsWereBlockedRef.current = false;
        }
      } catch {
        appsWereBlockedRef.current = false;
      }
    } else {
      appsWereBlockedRef.current = false;
    }

    const isAvailable = liveActivitiesService.isAvailable();

    if (isAvailable) {
      const currentTimer = taskTimerService.getActiveTimerForProtocol(
        protocol.id
      );
      const startTime = currentTimer?.startTime || Date.now();

      const activityId = await liveActivitiesService.startTimerActivity(
        protocol.id,
        protocol.title || "Timer",
        timeInSeconds,
        timeInSeconds,
        startTime
      );

      if (activityId) {
        const currentTimer = taskTimerService.getActiveTimerForProtocol(
          protocol.id
        );
        if (currentTimer) {
          taskTimerService.saveActiveTimer({
            ...currentTimer,
            activityId,
          });

          const { backgroundTimerService } =
            await import("../../../../services/background/backgroundTimerService");
          await backgroundTimerService.scheduleUpdatesForTimer(timeInSeconds);
        }
      }
    }

    setIsRunning(true);
  };

  const handleCancel = async () => {
    if (!protocol || !user?.id) return;

    setIsRunning(false);

    if (appsWereBlockedRef.current) {
      try {
        await screenTimeService.unblockAppsAfterFocusSession();
        appsWereBlockedRef.current = false;
      } catch {}
    }

    if (liveActivitiesService.isAvailable()) {
      try {
        await liveActivitiesService.endTimerActivity();
      } catch {
        //Silently ignore - activity may already be ended
      }
    }

    taskTimerService.clearActiveTimer(protocol.id);

    const today = getLocalDateString();
    const yesterday = getLocalDateString(
      new Date(Date.now() - 24 * 60 * 60 * 1000)
    );

    try {
      const todayInCourseTasks = await completedDaysService.getInCourseTasks(
        user.id,
        today
      );
      const yesterdayInCourseTasks =
        await completedDaysService.getInCourseTasks(user.id, yesterday);

      const inCourseTask =
        todayInCourseTasks.find((t) => t.protocolId === protocol.id) ||
        yesterdayInCourseTasks.find((t) => t.protocolId === protocol.id);

      if (inCourseTask) {
        await completedDaysService.removeInCourseTask(
          user.id,
          inCourseTask.startDate,
          protocol.id
        );
      }
    } catch {}

    if (notificationIdRef.current) {
      await Notifications.cancelScheduledNotificationAsync(
        notificationIdRef.current
      );
      notificationIdRef.current = null;
    }
    navigation.goBack();
  };

  const getFirstWord = (text: string): string => {
    return text.split(" ")[0] || text;
  };

  if (!protocol) {
    return (
      <View style={styles.container}>
        <ImageBackground
          source={ASSETS.prePaywall.background}
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          <View style={styles.backgroundOverlay} />
          <Text style={styles.errorText}>Tarefa não encontrada</Text>
        </ImageBackground>
      </View>
    );
  }

  const progress = totalTime > 0 ? 1 - remainingTime / totalTime : 0;
  const firstWord = getFirstWord(protocol.title);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={ASSETS.prePaywall.background}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.backgroundOverlay} />

        <View style={[styles.header, { paddingTop: top + 16 }]}>
          <View style={styles.headerTitleRow}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Protocolo Bruce Wayne</Text>
            <View style={{ width: 24 }} />
          </View>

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

        <View style={[styles.content, { paddingTop: 0 }]}>
          <Text style={styles.taskTitle}>{protocol.title}</Text>

          <View style={styles.timerContainer}>
            <View style={styles.timerSvgContainer}>
              <CircularTimer
                size={TIMER_SIZE}
                strokeWidth={24}
                progress={progress}
                totalTime={totalTime}
                remainingTime={remainingTime}
              />
            </View>
            <View style={styles.timerTextContainer}>
              <Text style={styles.timerText}>{formatTime(remainingTime)}</Text>
            </View>
          </View>

          {!isRunning ? (
            <TouchableOpacity style={styles.startButton} onPress={handleStart}>
              <Text style={styles.startButtonText}>Começar {firstWord}</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCancel}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <Text style={styles.autoCompleteText}>
                {t("common.taskTimer.autoComplete")}
              </Text>
            </>
          )}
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
  header: {
    paddingHorizontal: 20,
    marginBottom: 0,
    backgroundColor: "transparent",
  },
  headerTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  headerTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 16,
    letterSpacing: -0.32,
    color: "#838485",
    flex: 1,
    textAlign: "center",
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
  backButton: {
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  taskTitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 32,
    lineHeight: 38.4,
    letterSpacing: 0,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 40,
  },
  timerContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
    width: TIMER_SIZE,
    height: TIMER_SIZE,
  },
  timerSvgContainer: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  timerTextContainer: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    width: TIMER_SIZE,
    height: TIMER_SIZE,
  },
  timerText: {
    fontFamily: "AtkinsonHyperlegible_400Regular",
    fontWeight: "400",
    fontSize: 36,
    color: "#FFFFFF",
    textAlign: "center",
  },
  startButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 32,
    marginBottom: 16,
  },
  startButtonText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 16,
    color: "#000000",
  },
  cancelButton: {
    backgroundColor: "#E53430",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 32,
    marginBottom: 16,
  },
  cancelButtonText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 16,
    color: "#FFFFFF",
  },
  autoCompleteText: {
    fontFamily: "Avenir Next",
    fontWeight: "400",
    fontSize: 14,
    color: "#CCCCCC",
    textAlign: "center",
  },
  errorText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 50,
  },
});
