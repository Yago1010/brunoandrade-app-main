import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ASSETS } from "../../../../app/constants/assets";
import { completedDaysService } from "../../../../services/firebase/completedDaysService";
import { firestoreService } from "../../../../services/firebase/firestoreService";
import { updateDailyAlarmTime } from "../../../../services/notifications/dailyAlarm";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import { TimePicker } from "../components/TimePicker";

const DEFAULT_ALARM_TIME = "06:30";
const MAX_ALARM_TIME = "06:30";

export const AlarmTimeEditScreen: React.FC = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const { user } = useAuthState();
  const { t } = useI18n();
  const [alarmTime, setAlarmTime] = useState(DEFAULT_ALARM_TIME);
  const [isSaving, setIsSaving] = useState(false);
  const [currentDay, setCurrentDay] = useState(1);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      if (!user?.id) return;

      try {
        const userProfile = await firestoreService.getUserProfile(user.id);
        if (userProfile?.alarmTime) {
          setAlarmTime(userProfile.alarmTime);
        }
        setBalance(userProfile?.balance || 0);

        const day = await completedDaysService.getCurrentDay(user.id);
        setCurrentDay(day);
      } catch (error) {
        //eslint-disable-next-line no-console
        console.error("Error loading data:", error);
      }
    };

    loadData();
  }, [user?.id]);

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

  const handleSave = async () => {
    if (!user?.id) return;

    try {
      setIsSaving(true);
      await updateDailyAlarmTime(user.id, alarmTime);
      navigation.goBack();
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("Error saving alarm time:", error);
      try {
        await firestoreService.updateUserProfile(user.id, {
          alarmTime,
        });
        navigation.goBack();
      } catch (fallbackError) {
        //eslint-disable-next-line no-console
        console.error("Error in fallback save:", fallbackError);
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={ASSETS.prePaywall.background}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.backgroundOverlay} />

        {/*Header - Fixed*/}
        <View style={[styles.header, { paddingTop: top + 16 }]}>
          {/*Linha: Botão voltar + Protocolo Bruce Wayne */}
          <View style={styles.headerTitleRow}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{t("common.home.title")}</Text>
            <View style={{ width: 24 }} />
          </View>

          {/*Linha: Foguinho + Saldo */}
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

          {/*Linha: Título centralizado */}
          <View style={styles.titleRow}>
            <Text style={styles.screenTitle}>
              {t("common.alarmTime.title")}
            </Text>
          </View>

          {/*Linha: Descrição centralizada */}
          <View style={styles.descriptionRow}>
            <Text style={styles.daySubtitle}>
              {t("common.alarmTime.subtitle")}
            </Text>
          </View>
        </View>

        {/*Time Picker*/}
        <View style={styles.content}>
          <TimePicker
            value={alarmTime}
            onSelect={setAlarmTime}
            maxTime={MAX_ALARM_TIME}
          />
        </View>

        {/*Save Button*/}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={isSaving}
          >
            <Text style={styles.saveButtonText}>
              {isSaving
                ? t("common.alarmTime.saving")
                : t("common.alarmTime.save")}
            </Text>
          </TouchableOpacity>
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
    marginBottom: 16,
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
  titleRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    marginTop: 24,
  },
  backButton: {
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  screenTitle: {
    fontFamily: "AtkinsonHyperlegible_700Bold",
    fontWeight: "700",
    fontStyle: "normal",
    fontSize: 32,
    letterSpacing: 0,
    color: "#FFFFFF",
    textAlign: "center",
  },
  descriptionRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  daySubtitle: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 14,
    color: "#CCCCCC",
    textAlign: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    marginTop: -40,
  },
  saveButton: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 16,
    color: "#000000",
  },
});
