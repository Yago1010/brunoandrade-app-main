import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";

import { getLocalDateString } from "../../utils/dateUtils";
import { firestoreService } from "../firebase/firestoreService";
import { completedDaysService } from "../firebase/completedDaysService";
import { protocolService } from "../firebase/protocolService";

const DEFAULT_ALARM_TIME = "06:30";
const ALARM_NOTIFICATION_ID = "daily-alarm-notification";
const STORAGE_KEY_LAST_ENSURE_DATE = "dailyAlarm_lastEnsureDate";
const STORAGE_KEY_NOTIFICATION_ID = "dailyAlarm_notificationId";
const WAKE_UP_DEADLINE_HOUR = 7;
const NUMBER_OF_NOTIFICATIONS = 4;

const ensureSettingsFields = (
  settings: any
): {
  language: string;
  notifications: boolean;
  theme?: string;
  dailyAlarmEnabled?: boolean;
  dailyAlarmNotificationId?: string;
  lastAlarmScheduleDate?: string;
} => {
  const result: {
    language: string;
    notifications: boolean;
    theme?: string;
    dailyAlarmEnabled?: boolean;
    dailyAlarmNotificationId?: string;
    lastAlarmScheduleDate?: string;
  } = {
    language: settings?.language || "pt",
    notifications:
      settings?.notifications !== undefined ? settings.notifications : true,
  };

  if (settings?.theme) {
    result.theme = settings.theme;
  }
  if (settings?.dailyAlarmEnabled !== undefined) {
    result.dailyAlarmEnabled = settings.dailyAlarmEnabled;
  }
  if (settings?.dailyAlarmNotificationId) {
    result.dailyAlarmNotificationId = settings.dailyAlarmNotificationId;
  }
  if (settings?.lastAlarmScheduleDate) {
    result.lastAlarmScheduleDate = settings.lastAlarmScheduleDate;
  }

  return result;
};

const buildSettingsObject = (
  currentSettings: ReturnType<typeof ensureSettingsFields>,
  updates: Partial<ReturnType<typeof ensureSettingsFields>>
): Record<string, any> => {
  const result: Record<string, any> = {
    language: updates.language ?? currentSettings.language,
    notifications:
      updates.notifications !== undefined
        ? updates.notifications
        : currentSettings.notifications,
  };

  const theme = updates.theme ?? currentSettings.theme;
  if (theme) {
    result.theme = theme;
  }

  if (updates.dailyAlarmEnabled !== undefined) {
    result.dailyAlarmEnabled = updates.dailyAlarmEnabled;
  } else if (currentSettings.dailyAlarmEnabled !== undefined) {
    result.dailyAlarmEnabled = currentSettings.dailyAlarmEnabled;
  }

  const dailyAlarmNotificationId =
    updates.dailyAlarmNotificationId ?? currentSettings.dailyAlarmNotificationId;
  if (dailyAlarmNotificationId) {
    result.dailyAlarmNotificationId = dailyAlarmNotificationId;
  }

  const lastAlarmScheduleDate =
    updates.lastAlarmScheduleDate ?? currentSettings.lastAlarmScheduleDate;
  if (lastAlarmScheduleDate) {
    result.lastAlarmScheduleDate = lastAlarmScheduleDate;
  }

  return result;
};

export const requestAlarmPermissions = async (): Promise<boolean> => {
  try {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync({
        ios: {
          allowAlert: true,
          allowBadge: false,
          allowSound: true,
          allowAnnouncements: false,
        },
      });
      finalStatus = status;
    }

    if (finalStatus === "granted") {
      return true;
    }

    return false;
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error requesting permissions:", error);
    return false;
  }
};

export const getUserAlarmConfig = async (
  userId: string
): Promise<{ enabled: boolean; time: string }> => {
  try {
    const userProfile = await firestoreService.getUserProfile(userId);

    if (!userProfile) {
      return {
        enabled: true,
        time: DEFAULT_ALARM_TIME,
      };
    }

    const enabled =
      userProfile.settings?.dailyAlarmEnabled !== undefined
        ? userProfile.settings.dailyAlarmEnabled
        : true;

    const time = userProfile.alarmTime || DEFAULT_ALARM_TIME;

    return { enabled, time };
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error getting user alarm config:", error);
    try {
      const localTime = await AsyncStorage.getItem(`dailyAlarm_time_${userId}`);
      const localEnabled = await AsyncStorage.getItem(
        `dailyAlarm_enabled_${userId}`
      );

      return {
        enabled: localEnabled !== "false",
        time: localTime || DEFAULT_ALARM_TIME,
      };
    } catch {
      return { enabled: true, time: DEFAULT_ALARM_TIME };
    }
  }
};

const calculateNextAlarmDate = (time: string): Date => {
  const [hours, minutes] = time.split(":").map(Number);
  const now = new Date();
  const alarmDate = new Date();

  alarmDate.setHours(hours, minutes, 0, 0);

  if (alarmDate <= now) {
    alarmDate.setDate(alarmDate.getDate() + 1);
  }

  return alarmDate;
};

const calculateNotificationTimes = (alarmTime: string): Date[] => {
  const [alarmHours, alarmMinutes] = alarmTime.split(":").map(Number);
  const now = new Date();
  const today = new Date();
  today.setHours(alarmHours, alarmMinutes, 0, 0);

  if (today <= now) {
    today.setDate(today.getDate() + 1);
  }

  const deadline = new Date(today);
  deadline.setHours(WAKE_UP_DEADLINE_HOUR, 0, 0, 0);

  if (deadline <= today) {
    deadline.setDate(deadline.getDate() + 1);
    today.setDate(today.getDate() + 1);
  }

  const timeDiff = deadline.getTime() - today.getTime();
  const intervalMs = timeDiff / NUMBER_OF_NOTIFICATIONS;

  const notificationTimes: Date[] = [];
  for (let i = 0; i < NUMBER_OF_NOTIFICATIONS; i++) {
    const notificationTime = new Date(today.getTime() + intervalMs * i);
    notificationTimes.push(notificationTime);
  }

  return notificationTimes;
};

export const scheduleDailyAlarm = async (
  time: string,
  userId?: string
): Promise<string[]> => {
  try {
    const hasPermission = await requestAlarmPermissions();
    if (!hasPermission) {
      throw new Error("Notification permissions not granted");
    }

    await cancelDailyAlarm();

    const notificationTimes = calculateNotificationTimes(time);
    const notificationIds: string[] = [];

    for (let i = 0; i < notificationTimes.length; i++) {
      const notificationTime = notificationTimes[i];

      if (notificationTime <= new Date()) {
        continue;
      }

      const notificationContent: Notifications.NotificationContentInput = {
        title: "Alarme Diário",
        body:
          i === 0
            ? "Hora de começar seu dia!"
            : "Você ainda não marcou que acordou!",
        sound: "default",
        data: {
          type: "daily-alarm",
          userId,
          notificationIndex: i,
        },
      };

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: notificationContent,
        trigger: notificationTime,
        identifier: `${ALARM_NOTIFICATION_ID}-${i}`,
      });

      notificationIds.push(notificationId);
    }

    if (notificationIds.length > 0) {
      await AsyncStorage.setItem(
        STORAGE_KEY_NOTIFICATION_ID,
        JSON.stringify(notificationIds)
      );
    }

    return notificationIds;
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error scheduling alarm:", error);
    throw error;
  }
};

export const cancelDailyAlarm = async (
  notificationId?: string
): Promise<void> => {
  try {
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
      return;
    }

    const storedIds = await AsyncStorage.getItem(STORAGE_KEY_NOTIFICATION_ID);
    if (storedIds) {
      try {
        const ids = JSON.parse(storedIds);
        if (Array.isArray(ids)) {
          for (const id of ids) {
            try {
              await Notifications.cancelScheduledNotificationAsync(id);
            } catch {
              //Silently fail
            }
          }
        }
      } catch {
        try {
          await Notifications.cancelScheduledNotificationAsync(storedIds);
        } catch {
          //Silently fail
        }
      }
      await AsyncStorage.removeItem(STORAGE_KEY_NOTIFICATION_ID);
    }

    for (let i = 0; i < NUMBER_OF_NOTIFICATIONS; i++) {
      try {
        await Notifications.cancelScheduledNotificationAsync(
          `${ALARM_NOTIFICATION_ID}-${i}`
        );
      } catch {
        //Silently fail
      }
    }

    try {
      await Notifications.cancelScheduledNotificationAsync(
        ALARM_NOTIFICATION_ID
      );
    } catch {
      //Silently fail
    }
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error cancelling alarm:", error);
  }
};

export const checkIfUserWokeUp = async (userId: string): Promise<boolean> => {
  try {
    const today = getLocalDateString();
    const dayData = await completedDaysService.getDayData(userId, today);
    return dayData?.wokeUpOnTime === true;
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error checking if user woke up:", error);
    return false;
  }
};

export const checkIfUserSawFailure = async (
  userId: string
): Promise<boolean> => {
  try {
    const today = getLocalDateString();
    const dayData = await completedDaysService.getDayData(userId, today);
    return dayData?.sawFailure === true;
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error checking if user saw failure:", error);
    return false;
  }
};

export const markUserSawFailure = async (userId: string): Promise<void> => {
  try {
    const today = getLocalDateString();
    await completedDaysService.markSawFailure(userId, today, true);
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error marking user saw failure:", error);
    throw error;
  }
};

export const markUserWokeUp = async (
  userId: string,
  alarmTime?: string
): Promise<void> => {
  try {
    const today = getLocalDateString();
    const now = new Date();
    const deadline = new Date(now);
    deadline.setHours(WAKE_UP_DEADLINE_HOUR, 0, 0, 0);

    if (deadline <= now) {
      deadline.setDate(deadline.getDate() + 1);
    }

    const wokeUpOnTime = now < deadline;

    const allProtocols = await protocolService.getAllProtocols();
    await completedDaysService.initializeDay(
      userId,
      today,
      allProtocols.length
    );

    await completedDaysService.markWokeUpOnTime(
      userId,
      today,
      wokeUpOnTime
    );
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error marking user woke up:", error);
    throw error;
  }
};

export const getTimeUntilDeadline = (alarmTime: string): number => {
  const now = new Date();
  
  const deadline = new Date();
  deadline.setHours(WAKE_UP_DEADLINE_HOUR, 0, 0, 0);
  deadline.setMinutes(0);
  deadline.setSeconds(0);
  deadline.setMilliseconds(0);

  if (deadline <= now) {
    deadline.setDate(deadline.getDate() + 1);
  }

  const diffMs = deadline.getTime() - now.getTime();
  return Math.max(0, Math.floor(diffMs / 1000));
};

export const ensureDailyAlarmScheduled = async (
  userId: string
): Promise<void> => {
  try {
    const lastEnsureDate = await AsyncStorage.getItem(
      STORAGE_KEY_LAST_ENSURE_DATE
    );
    const today = getLocalDateString();

    const { enabled, time } = await getUserAlarmConfig(userId);

    if (!enabled) {
      await cancelDailyAlarm();
      return;
    }

    const storedNotificationIds = await AsyncStorage.getItem(
      STORAGE_KEY_NOTIFICATION_ID
    );

    const scheduledNotifications =
      await Notifications.getAllScheduledNotificationsAsync();

    const existingAlarms = scheduledNotifications.filter((n) => {
      if (n.identifier?.startsWith(ALARM_NOTIFICATION_ID)) return true;
      if (n.content.data?.type === "daily-alarm") return true;
      return false;
    });

    let needsReschedule = false;

    if (existingAlarms.length === 0 && !storedNotificationIds) {
      needsReschedule = true;
    } else if (existingAlarms.length < NUMBER_OF_NOTIFICATIONS) {
      needsReschedule = true;
    }

    const userProfile = await firestoreService.getUserProfile(userId);
    const lastScheduleDate = userProfile?.settings?.lastAlarmScheduleDate;

    if (lastScheduleDate !== today) {
      needsReschedule = true;
    }

    if (needsReschedule) {
      const notificationIds = await scheduleDailyAlarm(time, userId);

      try {
        const currentSettings = ensureSettingsFields(userProfile?.settings);
        const settingsToUpdate = buildSettingsObject(currentSettings, {
          dailyAlarmEnabled: enabled,
          dailyAlarmNotificationId: JSON.stringify(notificationIds),
          lastAlarmScheduleDate: today,
        });
        await firestoreService.updateUserProfile(userId, {
          settings: settingsToUpdate as any,
        });
      } catch {
        await AsyncStorage.setItem(`dailyAlarm_time_${userId}`, time);
        await AsyncStorage.setItem(
          `dailyAlarm_enabled_${userId}`,
          enabled.toString()
        );
        await AsyncStorage.setItem(
          `dailyAlarm_lastScheduleDate_${userId}`,
          today
        );
      }

      await AsyncStorage.setItem(STORAGE_KEY_LAST_ENSURE_DATE, today);
    }
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error ensuring alarm scheduled:", error);
  }
};

export const updateDailyAlarmTime = async (
  userId: string,
  time: string
): Promise<void> => {
  try {
    const { enabled } = await getUserAlarmConfig(userId);

    const userProfile = await firestoreService.getUserProfile(userId);
    const currentSettings = ensureSettingsFields(userProfile?.settings);
    const isEnabled =
      enabled !== undefined
        ? enabled
        : currentSettings.dailyAlarmEnabled !== false;

    const settingsToUpdate = buildSettingsObject(currentSettings, {
      dailyAlarmEnabled: isEnabled,
      lastAlarmScheduleDate: getLocalDateString(),
    });

    await firestoreService.updateUserProfile(userId, {
      alarmTime: time,
      settings: settingsToUpdate as any,
    });

    await AsyncStorage.setItem(`dailyAlarm_time_${userId}`, time);

    if (isEnabled) {
      const notificationIds = await scheduleDailyAlarm(time, userId);
      const updatedSettings = {
        ...currentSettings,
        dailyAlarmNotificationId: JSON.stringify(notificationIds),
        dailyAlarmEnabled: isEnabled,
      };
      await firestoreService.updateUserProfile(userId, {
        settings: updatedSettings,
      });
    }
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error updating alarm time:", error);
    throw error;
  }
};

export const setDailyAlarmEnabled = async (
  userId: string,
  enabled: boolean
): Promise<void> => {
  try {
    const userProfile = await firestoreService.getUserProfile(userId);
    const alarmTime = userProfile?.alarmTime || DEFAULT_ALARM_TIME;
    const currentSettings = ensureSettingsFields(userProfile?.settings);

    const settingsToUpdate = buildSettingsObject(currentSettings, {
      dailyAlarmEnabled: enabled,
      lastAlarmScheduleDate: enabled ? getLocalDateString() : undefined,
    });

    await firestoreService.updateUserProfile(userId, {
      settings: settingsToUpdate as any,
    });

    await AsyncStorage.setItem(
      `dailyAlarm_enabled_${userId}`,
      enabled.toString()
    );

    if (enabled) {
      const notificationIds = await scheduleDailyAlarm(alarmTime, userId);
      const updatedSettings = {
        ...currentSettings,
        dailyAlarmNotificationId: JSON.stringify(notificationIds),
      };
      await firestoreService.updateUserProfile(userId, {
        settings: updatedSettings,
      });
    } else {
      await cancelDailyAlarm();
      const updatedSettings = {
        ...currentSettings,
        dailyAlarmNotificationId: undefined,
      };
      await firestoreService.updateUserProfile(userId, {
        settings: updatedSettings,
      });
    }
  } catch (error) {
    //eslint-disable-next-line no-console
    console.error("❌ [DailyAlarm] Error setting alarm enabled:", error);
    throw error;
  }
};
