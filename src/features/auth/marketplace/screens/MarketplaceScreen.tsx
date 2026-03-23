import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  TextInput,
  Image,
  Modal,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ASSETS } from "../../../../app/constants/assets";
import { firestoreService } from "../../../../services/firebase/firestoreService";
import {
  marketplaceService,
  type IMarketplaceItem,
} from "../../../../services/firebase/marketplaceService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";

interface IPurchaseModalProps {
  visible: boolean;
  item: IMarketplaceItem | null;
  balance: number;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}

const PurchaseModal: React.FC<IPurchaseModalProps> = ({
  visible,
  item,
  balance,
  onClose,
  onConfirm,
  isLoading,
}) => {
  const { t } = useI18n();

  if (!item) return null;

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

  const hasEnoughBalance = balance >= item.value;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {t("marketplace.confirmPurchase")}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.modalBody}>
            {item.imageUrl && (
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.modalImage}
                resizeMode="cover"
              />
            )}
            <Text style={styles.modalItemName}>{item.name}</Text>
            <Text style={styles.modalItemDescription}>{item.description}</Text>

            <View style={styles.modalPriceContainer}>
              <Text style={styles.modalPriceLabel}>Valor:</Text>
              <Text style={styles.modalPriceValue}>
                $ {formatBalance(item.value)}
              </Text>
            </View>

            <View style={styles.modalBalanceContainer}>
              <Text style={styles.modalBalanceLabel}>Seu saldo:</Text>
              <Text style={styles.modalBalanceValue}>
                $ {formatBalance(balance)}
              </Text>
            </View>

            {!hasEnoughBalance && (
              <View style={styles.insufficientBalanceContainer}>
                <Ionicons name="warning" size={20} color="#E53430" />
                <Text style={styles.insufficientBalanceText}>
                  {t("marketplace.insufficientBalance")}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={[styles.modalButton, styles.modalButtonCancel]}
              onPress={onClose}
              disabled={isLoading}
            >
              <Text style={styles.modalButtonCancelText}>
                {t("common.buttons.cancel")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.modalButton,
                styles.modalButtonConfirm,
                !hasEnoughBalance && styles.modalButtonDisabled,
              ]}
              onPress={onConfirm}
              disabled={isLoading || !hasEnoughBalance}
            >
              {isLoading ? (
                <ActivityIndicator
                  color={!hasEnoughBalance ? "#FFFFFF" : "#000000"}
                />
              ) : (
                <Text
                  style={[
                    styles.modalButtonConfirmText,
                    !hasEnoughBalance && styles.modalButtonConfirmTextDisabled,
                  ]}
                >
                  {t("marketplace.purchase")}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

interface IMyPurchasesModalProps {
  visible: boolean;
  onClose: () => void;
}

const MyPurchasesModal: React.FC<IMyPurchasesModalProps> = ({
  visible,
  onClose,
}) => {
  const { t } = useI18n();
  const navigation = useNavigation();
  const { user } = useAuthState();
  const [purchasedItems, setPurchasedItems] = useState<IMarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (visible && user?.id) {
      loadPurchasedItems();
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, user?.id]);

  const loadPurchasedItems = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const items = await marketplaceService.getPurchasedItems(user.id);
      setPurchasedItems(items);
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("Error loading purchased items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleItemPress = (item: IMarketplaceItem) => {
    onClose();
    //@ts-ignore
    navigation.navigate("PurchasedItemDetails", { item });
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {t("marketplace.myPurchases")}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.modalBody}
            showsVerticalScrollIndicator={false}
          >
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#FFFFFF" />
              </View>
            ) : purchasedItems.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  {t("marketplace.noPurchases")}
                </Text>
              </View>
            ) : (
              purchasedItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.purchasedItem}
                  onPress={() => handleItemPress(item)}
                >
                  {item.imageUrl && (
                    <Image
                      source={{ uri: item.imageUrl }}
                      style={styles.purchasedItemImage}
                      resizeMode="cover"
                    />
                  )}
                  <View style={styles.purchasedItemInfo}>
                    <Text style={styles.purchasedItemName}>{item.name}</Text>
                    <Text style={styles.purchasedItemType}>
                      {t(`marketplace.types.${item.type}`)}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export const MarketplaceScreen: React.FC = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const { user } = useAuthState();
  const { t } = useI18n();

  const [balance, setBalance] = useState(0);
  const [items, setItems] = useState<IMarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<IMarketplaceItem | null>(
    null
  );
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [showMyPurchases, setShowMyPurchases] = useState(false);
  const [purchasing, setPurchasing] = useState(false);
  const [purchasedItemsMap, setPurchasedItemsMap] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    loadData();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      loadData();
    });

    return unsubscribe;
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigation]);

  useEffect(() => {
    if (user?.id && items.length > 0) {
      loadPurchasedStatus();
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, items]);

  const loadData = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);

      //Load balance
      const userProfile = await firestoreService.getUserProfile(user.id);
      setBalance(userProfile?.balance || 0);

      //Load marketplace items
      const marketplaceItems = await marketplaceService.getAvailableItems();
      setItems(marketplaceItems);
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("Error loading marketplace data:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadPurchasedStatus = async () => {
    if (!user?.id) return;

    try {
      const purchasedItems = await marketplaceService.getPurchasedItems(
        user.id
      );
      const purchasedMap: Record<string, boolean> = {};
      purchasedItems.forEach((item) => {
        purchasedMap[item.id] = true;
      });
      setPurchasedItemsMap(purchasedMap);
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("Error loading purchased status:", error);
    }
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

  const handleBack = () => {
    navigation.goBack();
  };

  const handleItemPress = (item: IMarketplaceItem) => {
    setSelectedItem(item);
    setShowPurchaseModal(true);
  };

  const handlePurchase = async () => {
    if (!selectedItem || !user?.id || purchasing) return;

    try {
      setPurchasing(true);
      const result = await marketplaceService.purchaseItem(
        selectedItem.id,
        user.id
      );

      if (result.success) {
        setBalance(result.newBalance);
        setShowPurchaseModal(false);
        setSelectedItem(null);
        await loadPurchasedStatus();
        Alert.alert(t("marketplace.purchaseSuccess"), "", [
          { text: t("common.ok"), onPress: () => loadData() },
        ]);
      } else {
        Alert.alert(t("marketplace.purchaseError"), result.error || "", [
          { text: t("common.ok") },
        ]);
      }
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("Error purchasing item:", error);
      Alert.alert(
        t("marketplace.purchaseError"),
        error instanceof Error ? error.message : "",
        [{ text: t("common.ok") }]
      );
    } finally {
      setPurchasing(false);
    }
  };

  const filteredItems = items.filter((item) => {
    if (purchasedItemsMap[item.id]) {
      return false;
    }

    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.owner.toLowerCase().includes(query)
    );
  });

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
          {/*Primeira linha: Subtítulo*/}
          <View style={styles.headerSubtitle}>
            <Text style={styles.subtitleText}>{t("marketplace.subtitle")}</Text>
          </View>

          {/*Segunda linha: Voltar + Título + Balance + Saco*/}
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{t("marketplace.title")}</Text>
            <View style={styles.headerRight}>
              <TouchableOpacity
                style={styles.balanceCard}
                onPress={() => setShowMyPurchases(true)}
              >
                <Text style={styles.balanceValue}>
                  $ {formatBalance(balance)}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.moneyBagButton}
                onPress={() => setShowMyPurchases(true)}
              >
                <Ionicons name="bag" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/*Search Bar*/}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder={t("marketplace.search")}
            placeholderTextColor="#666666"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <View style={styles.searchIconContainer}>
            <Ionicons name="search" size={20} color="#FFFFFF" />
          </View>
        </View>

        {/*Content*/}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FFFFFF" />
            <Text style={styles.loadingText}>{t("marketplace.loading")}</Text>
          </View>
        ) : filteredItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{t("marketplace.noItems")}</Text>
          </View>
        ) : (
          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
          >
            {filteredItems.map((item) => (
              <MarketplaceItemCard
                key={item.id}
                item={item}
                onPress={() => handleItemPress(item)}
                isPurchased={purchasedItemsMap[item.id] || false}
              />
            ))}
          </ScrollView>
        )}

        {/*Purchase Modal*/}
        <PurchaseModal
          visible={showPurchaseModal}
          item={selectedItem}
          balance={balance}
          onClose={() => {
            setShowPurchaseModal(false);
            setSelectedItem(null);
          }}
          onConfirm={handlePurchase}
          isLoading={purchasing}
        />

        {/*My Purchases Modal*/}
        <MyPurchasesModal
          visible={showMyPurchases}
          onClose={() => setShowMyPurchases(false)}
        />
      </ImageBackground>
    </View>
  );
};

interface IMarketplaceItemCardProps {
  item: IMarketplaceItem;
  onPress: () => void;
  isPurchased: boolean;
}

const MarketplaceItemCard: React.FC<IMarketplaceItemCardProps> = ({
  item,
  onPress,
  isPurchased,
}) => {
  const { t } = useI18n();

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

  return (
    <TouchableOpacity style={styles.itemCard} onPress={onPress}>
      {item.imageUrl && (
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.itemImage}
          resizeMode="cover"
        />
      )}
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemValue}>$ {formatBalance(item.value)}</Text>
      </View>
      {isPurchased && (
        <View style={styles.purchasedBadge}>
          <Text style={styles.purchasedBadgeText}>
            {t("marketplace.purchased")}
          </Text>
        </View>
      )}
    </TouchableOpacity>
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
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  headerSubtitle: {
    marginBottom: 12,
  },
  subtitleText: {
    fontFamily: "Avenir Next",
    fontSize: 14,
    fontWeight: "600",
    fontStyle: "normal",
    letterSpacing: 0,
    color: "#8C8C8C",
    textAlign: "center",
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontFamily: "AtkinsonHyperlegible_700Bold",
    fontSize: 20,
    fontWeight: "700",
    fontStyle: "normal",
    letterSpacing: -0.8,
    color: "#FFFFFF",
    flex: 1,
    textAlign: "center",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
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
  moneyBagButton: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#333333",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 24,
    marginBottom: 24,
    position: "relative",
  },
  searchInput: {
    flex: 1,
    fontFamily: "Avenir Next",
    fontSize: 14,
    fontWeight: "600",
    fontStyle: "normal",
    letterSpacing: 0,
    color: "#FFFFFF",
  },
  searchIconContainer: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "#1E1E1E",
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontFamily: "Avenir Next",
    fontSize: 14,
    color: "#FFFFFF",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  emptyText: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    color: "#FFFFFF",
    textAlign: "center",
  },
  itemCard: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    position: "relative",
  },
  itemImage: {
    width: "100%",
    height: 180,
    backgroundColor: "#333333",
    borderRadius: 12,
  },
  itemInfo: {
    padding: 16,
    alignItems: "center",
  },
  itemName: {
    fontFamily: "Avenir Next",
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 4,
    textAlign: "center",
  },
  itemValue: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "600",
    color: "#595959",
    textAlign: "center",
  },
  purchasedBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "#4CAF50",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  purchasedBadgeText: {
    fontFamily: "Avenir Next",
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  modalContent: {
    backgroundColor: "#1A1A1A",
    borderRadius: 16,
    width: "100%",
    maxHeight: "80%",
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#333333",
  },
  modalTitle: {
    fontFamily: "Avenir Next",
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
    flex: 1,
  },
  modalBody: {
    paddingHorizontal: 12,
    paddingVertical: 20,
    maxHeight: 400,
  },
  modalImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: "#333333",
  },
  modalItemName: {
    fontFamily: "Avenir Next",
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  modalItemDescription: {
    fontFamily: "Avenir Next",
    fontSize: 14,
    color: "#CCCCCC",
    marginBottom: 16,
  },
  modalPriceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  modalPriceLabel: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    color: "#CCCCCC",
  },
  modalPriceValue: {
    fontFamily: "Avenir Next",
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  modalBalanceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalBalanceLabel: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    color: "#CCCCCC",
  },
  modalBalanceValue: {
    fontFamily: "Avenir Next",
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  insufficientBalanceContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E53430",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  insufficientBalanceText: {
    fontFamily: "Avenir Next",
    fontSize: 14,
    color: "#FFFFFF",
    marginLeft: 8,
  },
  modalFooter: {
    flexDirection: "row",
    gap: 12,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#333333",
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  modalButtonCancel: {
    backgroundColor: "#333333",
  },
  modalButtonCancelText: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  modalButtonConfirm: {
    backgroundColor: "#FFFFFF",
  },
  modalButtonDisabled: {
    backgroundColor: "#666666",
  },
  modalButtonConfirmText: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
  },
  modalButtonConfirmTextDisabled: {
    color: "#FFFFFF",
  },
  detailsSection: {
    marginBottom: 16,
  },
  detailsLabel: {
    fontFamily: "Avenir Next",
    fontSize: 14,
    fontWeight: "600",
    color: "#CCCCCC",
    marginBottom: 4,
  },
  detailsValue: {
    fontFamily: "Avenir Next",
    fontSize: 14,
    color: "#FFFFFF",
  },
  purchasedItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: 0,
  },
  purchasedItemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: "#333333",
    marginRight: 12,
  },
  purchasedItemInfo: {
    flex: 1,
  },
  purchasedItemName: {
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  purchasedItemType: {
    fontFamily: "Avenir Next",
    fontSize: 14,
    color: "#CCCCCC",
  },
});
