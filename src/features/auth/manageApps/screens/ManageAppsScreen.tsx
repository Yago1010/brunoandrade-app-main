import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  ActivityIndicator,
  Image,
  Alert,
} from "react-native";

import { appStoreIconService } from "../../../../services/appStoreIconService";
import { blockedAppsService } from "../../../../services/firebase/blockedAppsService";
import { installedAppsService } from "../../../../services/installedAppsService";
import { screenTimeService } from "../../../../services/screenTime";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";

interface IApp {
  id: string;
  name: string;
  packageName: string;
  icon?: string;
  iconUrl?: string;
  isBlocked: boolean;
}

export const ManageAppsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useAuthState();
  const [apps, setApps] = useState<IApp[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadApps();
    }
  }, [user?.id]);

  const loadApps = async () => {
    try {
      setLoading(true);

      const installedApps = await installedAppsService.getInstalledApps();

      if (!user?.id) {
        const appsWithBlockStatus = installedApps.map((app) => ({
          ...app,
          isBlocked: false,
          iconUrl: undefined,
        }));
        setApps(appsWithBlockStatus);

        const bundleIds = installedApps.map((app) => app.packageName);
        const iconUrls =
          await appStoreIconService.getMultipleAppIcons(bundleIds);

        setApps((prevApps) =>
          prevApps.map((app) => ({
            ...app,
            iconUrl: iconUrls[app.packageName] || app.icon,
          }))
        );

        setLoading(false);
        return;
      }

      const blockedAppsData = await blockedAppsService.getUserBlockedApps(
        user.id
      );

      const blockedMap = new Map(
        blockedAppsData.map((app) => [app.packageName, app])
      );

      const appsWithBlockStatus = installedApps.map((app) => {
        const blockedData = blockedMap.get(app.packageName);
        return {
          ...app,
          isBlocked: blockedData?.isBlocked || false,
          iconUrl: blockedData?.iconUrl || undefined,
        };
      });

      setApps(appsWithBlockStatus);

      const bundleIds = installedApps
        .filter(
          (app) =>
            !blockedMap.has(app.packageName) ||
            !blockedMap.get(app.packageName)?.iconUrl
        )
        .map((app) => app.packageName);

      if (bundleIds.length > 0) {
        const iconUrls =
          await appStoreIconService.getMultipleAppIcons(bundleIds);

        setApps((prevApps) =>
          prevApps.map((app) => ({
            ...app,
            iconUrl: app.iconUrl || iconUrls[app.packageName] || app.icon,
          }))
        );
      }
    } catch {
      //Silently fail
    } finally {
      setLoading(false);
    }
  };

  const toggleAppBlock = async (appId: string) => {
    if (!user?.id) {
      setApps((prevApps) =>
        prevApps.map((app) =>
          app.id === appId ? { ...app, isBlocked: !app.isBlocked } : app
        )
      );
      return;
    }

    setApps((prevApps) =>
      prevApps.map((app) =>
        app.id === appId ? { ...app, isBlocked: !app.isBlocked } : app
      )
    );

    try {
      const app = apps.find((a) => a.id === appId);
      if (!app) return;

      const newBlockStatus = !app.isBlocked;

      await blockedAppsService.setAppBlockStatus(user.id, {
        packageName: app.packageName,
        appName: app.name,
        isBlocked: newBlockStatus,
        icon: app.icon,
        iconUrl: app.iconUrl,
      });
    } catch {
      setApps((prevApps) =>
        prevApps.map((app) =>
          app.id === appId ? { ...app, isBlocked: !app.isBlocked } : app
        )
      );
    }
  };

  const blockedCount = apps.filter((app) => app.isBlocked).length;

  const handleShowNativePicker = async () => {
    try {
      const authStatus = await screenTimeService.checkAuthorizationStatus();

      if (!authStatus.authorized) {
        Alert.alert(
          "Permissão Necessária",
          "Para bloquear apps, precisamos de permissão do Screen Time. Deseja conceder?",
          [
            { text: "Cancelar", style: "cancel" },
            {
              text: "Conceder",
              onPress: async () => {
                try {
                  await screenTimeService.requestAuthorization();
                  handleShowNativePicker();
                } catch {
                  Alert.alert("Erro", "Não foi possível obter permissão");
                }
              },
            },
          ]
        );
        return;
      }

      const result = await screenTimeService.showAppPicker([]);

      if (result.selectedApps > 0) {
        Alert.alert(
          "✅ Bloqueio Configurado!",
          `Você selecionou ${result.selectedApps} app(s) no sistema da Apple.\n\nEstes apps serão REALMENTE bloqueados durante suas sessões de foco.\n\n💡 Dica: Os toggles abaixo são apenas para referência visual. O bloqueio real é feito pelo seletor nativo.`,
          [{ text: "Entendi" }]
        );
      } else {
        Alert.alert(
          "Nenhum App Selecionado",
          "Você não selecionou nenhum app no seletor do sistema.\n\nPara que os apps sejam realmente bloqueados, você precisa selecioná-los usando o botão 'Seleção de Apps do Sistema'.",
          [{ text: "OK" }]
        );
      }
    } catch (error: any) {
      Alert.alert(
        "Erro",
        error?.message || "Não foi possível abrir seletor de apps"
      );
    }
  };

  const renderApp = ({ item }: { item: IApp }) => {
    const hasRealIcon = item.iconUrl && item.iconUrl.startsWith("http");

    return (
      <View style={styles.appItem}>
        <View style={styles.appInfo}>
          <View style={styles.appIcon}>
            {hasRealIcon ? (
              <Image
                source={{ uri: item.iconUrl }}
                style={styles.appIconImage}
                resizeMode="cover"
              />
            ) : (
              <Text style={styles.appIconText}>
                {item.iconUrl || item.icon || "📱"}
              </Text>
            )}
          </View>
          <View style={styles.appDetails}>
            <Text style={styles.appName}>{item.name}</Text>
          </View>
        </View>
        <Switch
          value={item.isBlocked}
          onValueChange={() => toggleAppBlock(item.id)}
          trackColor={{ false: "#767577", true: "#FF3B30" }}
          thumbColor={item.isBlocked ? "#FFFFFF" : "#f4f3f4"}
        />
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Gerenciar Apps</Text>
          <View style={styles.backButton} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text style={styles.loadingText}>Carregando apps...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gerenciar Apps</Text>
        <View style={styles.backButton} />
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          {blockedCount}{" "}
          {blockedCount === 1 ? "app bloqueado" : "apps bloqueados"}
        </Text>
        <Text style={styles.summarySubtext}>
          Estes apps serão bloqueados durante as sessões de foco
        </Text>
      </View>

      <View style={styles.infoBanner}>
        <Ionicons name="lock-closed" size={20} color="#4A90E2" />
        <Text style={styles.infoBannerText}>
          🔒 Bloqueio REAL: Use o botão abaixo (seletor da Apple)
          {"\n"}
          👁️ Toggles abaixo: Apenas referência visual
        </Text>
      </View>

      <TouchableOpacity
        style={styles.nativePickerButton}
        onPress={handleShowNativePicker}
      >
        <View style={styles.nativePickerContent}>
          <Ionicons name="lock-closed" size={24} color="#FFFFFF" />
          <View style={styles.nativePickerText}>
            <Text style={styles.nativePickerTitle}>
              Seleção de Apps do Sistema
            </Text>
            <Text style={styles.nativePickerSubtitle}>
              Use o seletor nativo da Apple para bloquear apps de verdade
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
        </View>
      </TouchableOpacity>

      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>APPS INSTALADOS (Apenas Visual)</Text>
        <View style={styles.dividerLine} />
      </View>

      {apps.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>📱</Text>
          <Text style={styles.emptySubtext}>
            Nenhum app compatível encontrado
          </Text>
        </View>
      ) : (
        <FlatList
          data={apps}
          renderItem={renderApp}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#2A2A2A",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  backButtonText: {
    fontSize: 28,
    color: "#FFFFFF",
    fontWeight: "300",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  summary: {
    padding: 20,
    backgroundColor: "#1A1A1A",
    borderBottomWidth: 1,
    borderBottomColor: "#2A2A2A",
  },
  summaryText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  summarySubtext: {
    fontSize: 14,
    color: "#999999",
  },
  infoBanner: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    backgroundColor: "#1A2A3A",
    borderLeftWidth: 4,
    borderLeftColor: "#4A90E2",
    borderRadius: 8,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 13,
    color: "#B0C4DE",
    lineHeight: 18,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#333333",
  },
  dividerText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#666666",
    letterSpacing: 1,
    marginHorizontal: 12,
  },
  nativePickerButton: {
    marginHorizontal: 16,
    marginVertical: 12,
    backgroundColor: "#4A90E2",
    borderRadius: 12,
    overflow: "hidden",
  },
  nativePickerContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  nativePickerText: {
    flex: 1,
  },
  nativePickerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  nativePickerSubtitle: {
    fontSize: 13,
    color: "#E0E0E0",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#CCCCCC",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptySubtext: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
  },
  listContent: {
    padding: 16,
  },
  appItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  appInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  appIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#2A2A2A",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    overflow: "hidden",
  },
  appIconImage: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  appIconText: {
    fontSize: 28,
    lineHeight: 32,
    textAlign: "center",
  },
  appDetails: {
    flex: 1,
  },
  appName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
