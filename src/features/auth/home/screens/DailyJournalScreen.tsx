import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ASSETS } from "../../../../app/constants/assets";
import { getLocalDateString } from "../../../../utils/dateUtils";
import { completedDaysService } from "../../../../services/firebase/completedDaysService";
import { firestoreService } from "../../../../services/firebase/firestoreService";
import {
  protocolService,
  type IProtocol,
} from "../../../../services/firebase/protocolService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";

interface DailyJournalScreenParams {
  protocol: IProtocol;
}

export const DailyJournalScreen: React.FC = () => {
  const { top, bottom } = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();
  const { user } = useAuthState();
  const { t } = useI18n();
  const { protocol } = (route.params as DailyJournalScreenParams) || {};

  const [currentDay, setCurrentDay] = useState(1);
  const [balance, setBalance] = useState(0);
  const [answers, setAnswers] = useState({
    dayReview: "",
    gratitude: "",
    learned: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!user?.id) return;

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

  const handleSubmit = async () => {
    if (!user?.id || !protocol || isSubmitting) return;

    if (
      !answers.dayReview.trim() &&
      !answers.gratitude.trim() &&
      !answers.learned.trim()
    ) {
      return;
    }

    setIsSubmitting(true);

    try {
      const today = getLocalDateString();
      const allProtocols = await protocolService.getAllProtocols();
      const allProtocolIds = allProtocols.map((p) => p.id);

      await completedDaysService.completeDailyJournal(
        user.id,
        today,
        protocol.id,
        allProtocolIds,
        {
          dayReview: answers.dayReview.trim(),
          gratitude: answers.gratitude.trim(),
          learned: answers.learned.trim(),
        }
      );

      navigation.navigate("Home" as never);
    } catch (error) {
      console.error("Error submitting journal:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (): string => {
    const today = new Date();
    const day = today.getDate().toString().padStart(2, "0");
    const month = (today.getMonth() + 1).toString().padStart(2, "0");
    return t("common.dailyJournal.dayFormat", { day, month });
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
          <Text style={styles.errorText}>
            {t("common.dailyJournal.taskNotFound")}
          </Text>
        </ImageBackground>
      </View>
    );
  }

  const canSubmit =
    answers.dayReview.trim() ||
    answers.gratitude.trim() ||
    answers.learned.trim();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ImageBackground
        source={ASSETS.prePaywall.background}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.backgroundOverlay} />

        {/*Header - Fixed*/}
        <View style={[styles.header, { paddingTop: top + 16 }]}>
          <View style={styles.headerTitleRow}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>
              {t("common.dailyJournal.title")}
            </Text>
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

        {/*Content - Scrollable*/}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: bottom + 20 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <Text style={styles.dateText}>{formatDate()}</Text>

            {/*Question 1: Como foi o seu dia?*/}
            <View style={styles.questionContainer}>
              <Text style={styles.questionText}>
                {t("common.dailyJournal.questions.dayReview")}
              </Text>
              <TextInput
                style={styles.textInput}
                placeholder={t("common.dailyJournal.placeholder")}
                placeholderTextColor="#BBBBBB"
                multiline
                value={answers.dayReview}
                onChangeText={(text) =>
                  setAnswers({ ...answers, dayReview: text })
                }
              />
            </View>

            {/*Question 2: Pelo que você é grato hoje?*/}
            <View style={styles.questionContainer}>
              <Text style={styles.questionText}>
                {t("common.dailyJournal.questions.gratitude")}
              </Text>
              <TextInput
                style={styles.textInput}
                placeholder={t("common.dailyJournal.placeholder")}
                placeholderTextColor="#BBBBBB"
                multiline
                value={answers.gratitude}
                onChangeText={(text) =>
                  setAnswers({ ...answers, gratitude: text })
                }
              />
            </View>

            {/*Question 3: O que aprendeu?*/}
            <View style={styles.questionContainer}>
              <Text style={styles.questionText}>
                {t("common.dailyJournal.questions.learned")}
              </Text>
              <TextInput
                style={styles.textInput}
                placeholder={t("common.dailyJournal.placeholder")}
                placeholderTextColor="#BBBBBB"
                multiline
                value={answers.learned}
                onChangeText={(text) =>
                  setAnswers({ ...answers, learned: text })
                }
              />
            </View>

            <TouchableOpacity
              style={[
                styles.submitButton,
                (!canSubmit || isSubmitting) && styles.submitButtonDisabled,
              ]}
              onPress={handleSubmit}
              disabled={!canSubmit || isSubmitting}
            >
              <Text style={styles.submitButtonText}>
                {isSubmitting
                  ? t("common.dailyJournal.saving")
                  : t("common.dailyJournal.save")}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ImageBackground>
    </KeyboardAvoidingView>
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
  backButton: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  content: {
    flex: 1,
  },
  dateText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 16,
    color: "#B5B5B5",
    marginBottom: 24,
  },
  questionContainer: {
    marginBottom: 32,
  },
  questionText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 12,
  },
  textInput: {
    fontFamily: "Avenir Next",
    fontSize: 14,
    color: "#BBBBBB",
    backgroundColor: "transparent",
    borderRadius: 8,
    minHeight: 100,
    textAlignVertical: "top",
  },
  submitButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 32,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 20,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontSize: 16,
    color: "#000000",
  },
  errorText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 50,
  },
});
