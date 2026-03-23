import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from "react-native";

import { blockedAppsService } from "../../../../services/firebase/blockedAppsService";
import { blockedAppsFirestoreService } from "../../../../services/screenTime/blockedAppsFirestoreService";
import { screenTimeService } from "../../../../services/screenTime/ScreenTimeService";
import { useI18n } from "../../../../shared/i18n";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";

interface IBlockedApp {
  id: string;
  name: string;
  icon?: string;
  iconUrl?: string;
}

interface IBlockedAppsManagerProps {
  blockedApps?: IBlockedApp[];
  onManageApps?: () => void;
  onAppsUpdated?: () => void;
}

export const BlockedAppsManager: React.FC<IBlockedAppsManagerProps> = ({
  blockedApps: blockedAppsProp,
  onManageApps,
  onAppsUpdated,
}) => {
  const { user, logout } = useAuthState();
  const { t } = useI18n();
  const [blockedApps, setBlockedApps] = useState<IBlockedApp[]>([]);
  const [blockedAppsCount, setBlockedAppsCount] = useState<number>(0);

  useEffect(() => {
    const loadApps = async () => {
      if (blockedAppsProp && blockedAppsProp.length > 0) {
        setBlockedApps(blockedAppsProp);
        return;
      }

      if (!user?.id) {
        return;
      }

      try {
        const apps = await blockedAppsService.getActiveBlockedApps(user.id);

        if (apps.length > 0) {
          const formattedApps: IBlockedApp[] = apps.map((app) => ({
            id: app.packageName,
            name: app.appName,
            icon: app.icon,
            iconUrl: app.iconUrl,
          }));
          setBlockedApps(formattedApps);
          setBlockedAppsCount(0);
        } else {
          const count = await blockedAppsFirestoreService.getBlockedAppsCount(
            user.id
          );
          setBlockedApps([]);
          setBlockedAppsCount(count);
        }
      } catch {
        try {
          const count = await blockedAppsFirestoreService.getBlockedAppsCount(
            user.id
          );
          setBlockedApps([]);
          setBlockedAppsCount(count);
        } catch {
          setBlockedAppsCount(0);
        }
      }
    };

    loadApps();
  }, [user?.id, blockedAppsProp]);

  const displayApps = blockedApps.slice(0, 3);
  const remainingCount = blockedApps.length - 3;

  const handleShowNativePicker = async () => {
    if (!user?.id) {
      Alert.alert(
        t("auth.authenticationExpired.title"),
        t("auth.authenticationExpired.message"),
        [
          {
            text: t("auth.authenticationExpired.confirmButton"),
            onPress: async () => {
              await logout();
            },
          },
        ]
      );
      return;
    }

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

      const selectionJSON = await blockedAppsFirestoreService.openAppPicker(
        user.id
      );

      if (selectionJSON) {
        Alert.alert(
          "✅ Bloqueio Configurado!",
          "Os apps selecionados serão bloqueados automaticamente quando você iniciar um timer de protocolo que requer foco.",
          [{ text: "Entendi" }]
        );

        onAppsUpdated?.();

        if (!blockedAppsProp && user?.id) {
          try {
            const apps = await blockedAppsService.getActiveBlockedApps(user.id);

            if (apps.length > 0) {
              const formattedApps: IBlockedApp[] = apps.map((app) => ({
                id: app.packageName,
                name: app.appName,
                icon: app.icon,
                iconUrl: app.iconUrl,
              }));
              setBlockedApps(formattedApps);
            } else {
              const count =
                await blockedAppsFirestoreService.getBlockedAppsCount(user.id);
              if (count > 0) {
                const placeholderApps: IBlockedApp[] = Array.from(
                  { length: count },
                  (_, i) => ({
                    id: `app_${i}`,
                    name: `App ${i + 1}`,
                    icon: "📱",
                  })
                );
                setBlockedApps(placeholderApps);
              } else {
                setBlockedApps([]);
              }
            }
          } catch {
            try {
              const count =
                await blockedAppsFirestoreService.getBlockedAppsCount(user.id);
              if (count > 0) {
                const placeholderApps: IBlockedApp[] = Array.from(
                  { length: count },
                  (_, i) => ({
                    id: `app_${i}`,
                    name: `App ${i + 1}`,
                    icon: "📱",
                  })
                );
                setBlockedApps(placeholderApps);
              }
            } catch {
              //Silently fail
            }
          }
        }
      }
    } catch (error) {
      Alert.alert(
        "Erro",
        (error as { message?: string })?.message ||
          "Não foi possível abrir seletor de apps"
      );
    }
  };

  const renderAppIcon = (app: IBlockedApp) => {
    const hasRealIcon = app.iconUrl && app.iconUrl.startsWith("http");

    return (
      <View key={app.id} style={styles.appIcon}>
        {hasRealIcon ? (
          <Image
            source={{ uri: app.iconUrl }}
            style={styles.appIconImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.appIconPlaceholder}>
            <Text style={styles.appIconText}>
              {app.iconUrl || app.icon || app.name[0].toUpperCase()}
            </Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.card}
        onPress={handleShowNativePicker}
        activeOpacity={0.8}
      >
        <View style={styles.topRow}>
          <Ionicons name="lock-closed" size={16} color="#FFFFFF" />
          {blockedApps.length > 0 ? (
            <View style={styles.appsRow}>
              {displayApps.map((app) => renderAppIcon(app))}
              {remainingCount > 0 && (
                <Text style={styles.moreText}>+{remainingCount} outros</Text>
              )}
            </View>
          ) : blockedAppsCount > 0 ? (
            <View style={styles.appsRow}>
              {blockedAppsCount >= 6 ? (
                <Text style={styles.countText}>+{blockedAppsCount} outros</Text>
              ) : (
                <Text style={styles.countText}>
                  {blockedAppsCount}{" "}
                  {blockedAppsCount === 1
                    ? t("home.blockedApps.appSingular") ||
                      "aplicativo bloqueado"
                    : t("home.blockedApps.appPlural") ||
                      "aplicativos bloqueados"}
                </Text>
              )}
            </View>
          ) : null}
          <Ionicons name="ellipsis-horizontal" size={16} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>
          {t("home.blockedApps.title") || "Aplicativos bloqueados"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 16,
  },
  card: {
    height: 79,
    borderRadius: 16,
    backgroundColor: "rgba(39, 39, 42, 0.8)",
    borderWidth: 1,
    borderColor: "#3F3F46",
    padding: 16,
    justifyContent: "space-between",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  appsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  appIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    overflow: "hidden",
  },
  appIconImage: {
    width: 32,
    height: 32,
  },
  appIconPlaceholder: {
    width: 32,
    height: 32,
    backgroundColor: "#3F3F46",
    justifyContent: "center",
    alignItems: "center",
  },
  appIconText: {
    fontSize: 14,
    color: "#FFFFFF",
  },
  moreText: {
    fontFamily: "Avenir Next",
    fontWeight: "400",
    fontSize: 12,
    color: "#FFFFFF",
    opacity: 0.7,
  },
  countText: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 12,
    letterSpacing: 0,
    color: "#D3D3D7",
  },
  title: {
    fontFamily: "Avenir Next",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 14,
    lineHeight: 14,
    letterSpacing: 0,
    color: "#FFFFFF",
  },
});
