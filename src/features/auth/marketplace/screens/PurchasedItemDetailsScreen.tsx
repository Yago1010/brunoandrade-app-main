import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  Image,
  Linking,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ASSETS } from "../../../../app/constants/assets";
import type { IMarketplaceItem } from "../../../../services/firebase/marketplaceService";
import { useI18n } from "../../../../shared/i18n";

interface IPurchasedItemDetailsScreenParams {
  item: IMarketplaceItem;
}

export const PurchasedItemDetailsScreen: React.FC = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();
  const { t } = useI18n();

  const { item } = (route.params as IPurchasedItemDetailsScreenParams) || {};

  if (!item) {
    return (
      <View style={styles.container}>
        <ImageBackground
          source={ASSETS.home.background}
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          <View style={styles.backgroundOverlay} />
          <Text style={styles.errorText}>Item não encontrado</Text>
        </ImageBackground>
      </View>
    );
  }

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

  const formatDate = (timestamp: { toDate: () => Date }): string => {
    if (!timestamp) return "-";
    const date = timestamp.toDate();
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleLinkPress = async (url: string) => {
    if (!url) return;

    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      }
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("Error opening link:", error);
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={ASSETS.home.background}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.backgroundOverlay} />

        {/*Header*/}
        <View style={[styles.header, { paddingTop: top + 16 }]}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{item.name}</Text>
          <View style={styles.headerRight} />
        </View>

        {/*Content*/}
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {item.imageUrl && (
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.itemImage}
              resizeMode="cover"
            />
          )}

          <View style={styles.detailsSection}>
            <Text style={styles.detailsLabel}>
              {t("marketplace.details.owner")}:
            </Text>
            <Text style={styles.detailsValue}>{item.owner}</Text>
          </View>

          <View style={styles.detailsSection}>
            <Text style={styles.detailsLabel}>
              {t("marketplace.details.value")}:
            </Text>
            <Text style={styles.detailsValue}>
              $ {formatBalance(item.value)}
            </Text>
          </View>

          <View style={styles.detailsSection}>
            <Text style={styles.detailsLabel}>
              {t("marketplace.details.description")}:
            </Text>
            <Text style={styles.detailsValue}>{item.description}</Text>
          </View>

          {item.type === "video" && (
            <View style={styles.detailsSection}>
              <Text style={styles.detailsLabel}>
                {t("marketplace.details.videoUrl")}:
              </Text>
              {item.videoUrl ? (
                <TouchableOpacity
                  onPress={() => handleLinkPress(item.videoUrl!)}
                  style={styles.linkButton}
                >
                  <Text style={styles.linkText}>{item.videoUrl}</Text>
                  <Ionicons name="open-outline" size={16} color="#FFFFFF" />
                </TouchableOpacity>
              ) : (
                <Text style={styles.detailsValue}>-</Text>
              )}
            </View>
          )}

          {item.type === "presencialEvent" && (
            <>
              <View style={styles.detailsSection}>
                <Text style={styles.detailsLabel}>
                  {t("marketplace.details.eventDate")}:
                </Text>
                <Text style={styles.detailsValue}>
                  {item.eventDate ? formatDate(item.eventDate) : "-"}
                </Text>
              </View>
              <View style={styles.detailsSection}>
                <Text style={styles.detailsLabel}>
                  {t("marketplace.details.eventTime")}:
                </Text>
                <Text style={styles.detailsValue}>{item.eventTime || "-"}</Text>
              </View>
              <View style={styles.detailsSection}>
                <Text style={styles.detailsLabel}>
                  {t("marketplace.details.eventLocation")}:
                </Text>
                <Text style={styles.detailsValue}>
                  {item.eventLocation || "-"}
                </Text>
              </View>
            </>
          )}

          {item.type === "onlineEvent" && (
            <>
              <View style={styles.detailsSection}>
                <Text style={styles.detailsLabel}>
                  {t("marketplace.details.onlineEventLink")}:
                </Text>
                {item.onlineEventLink ? (
                  <TouchableOpacity
                    onPress={() => handleLinkPress(item.onlineEventLink!)}
                    style={styles.linkButton}
                  >
                    <Text style={styles.linkText}>{item.onlineEventLink}</Text>
                    <Ionicons name="open-outline" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                ) : (
                  <Text style={styles.detailsValue}>-</Text>
                )}
              </View>
              <View style={styles.detailsSection}>
                <Text style={styles.detailsLabel}>
                  {t("marketplace.details.onlineEventTime")}:
                </Text>
                <Text style={styles.detailsValue}>
                  {item.onlineEventTime || "-"}
                </Text>
              </View>
            </>
          )}

          {item.type === "community" && (
            <>
              <View style={styles.detailsSection}>
                <Text style={styles.detailsLabel}>
                  {t("marketplace.details.communityName")}:
                </Text>
                <Text style={styles.detailsValue}>
                  {item.communityName || "-"}
                </Text>
              </View>
              <View style={styles.detailsSection}>
                <Text style={styles.detailsLabel}>
                  {t("marketplace.details.communityLink")}:
                </Text>
                {item.communityLink ? (
                  <TouchableOpacity
                    onPress={() => handleLinkPress(item.communityLink!)}
                    style={styles.linkButton}
                  >
                    <Text style={styles.linkText}>{item.communityLink}</Text>
                    <Ionicons name="open-outline" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                ) : (
                  <Text style={styles.detailsValue}>-</Text>
                )}
              </View>
            </>
          )}
        </ScrollView>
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
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  backButton: {
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontFamily: "Avenir Next",
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
    flex: 1,
    textAlign: "center",
    marginHorizontal: 16,
  },
  headerRight: {
    width: 20,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  itemImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 24,
    backgroundColor: "#333333",
  },
  detailsSection: {
    marginBottom: 20,
  },
  detailsLabel: {
    fontFamily: "Avenir Next",
    fontSize: 14,
    fontWeight: "600",
    color: "#FFF",
    marginBottom: 8,
  },
  detailsValue: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "400",
    color: "#FFFFFF",
  },
  errorText: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    color: "#FFFFFF",
    textAlign: "center",
    marginTop: 100,
  },
  linkButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#1A1A1A",
    borderRadius: 8,
    gap: 8,
  },
  linkText: {
    flex: 1,
    fontFamily: "Avenir Next",
    fontSize: 14,
    fontWeight: "400",
    color: "#4A9EFF",
    textDecorationLine: "underline",
  },
});
