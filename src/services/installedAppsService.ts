import { NativeModules, Platform, Image } from "react-native";

interface IInstalledApp {
  id: string;
  name: string;
  packageName: string;
  icon?: string; //URI ou base64
}

interface IAppManagerModule {
  getInstalledApps: () => Promise<IInstalledApp[]>;
}

const { AppManager } = NativeModules as { AppManager: IAppManagerModule };

export const installedAppsService = {
  async getInstalledApps(): Promise<IInstalledApp[]> {
    try {
      if (!AppManager) {
        return this.getFallbackApps();
      }

      const apps = await AppManager.getInstalledApps();

      const filteredApps = apps
        .filter((app) => !this.isSystemApp(app.packageName))
        .sort((a, b) => a.name.localeCompare(b.name));

      if (filteredApps.length === 0) {
        return this.getFallbackApps();
      }
      
      return filteredApps;
    } catch (error) {
      console.error("❌ [InstalledAppsService] Error getting apps:", error);
      return this.getFallbackApps();
    }
  },

  isSystemApp(packageName: string): boolean {
    const systemPrefixes = [
      "com.android.system",
      "com.google.android",
      "com.apple.", // Apps nativos da Apple (Safari, Messages, Phone, etc)
      "com.android.chrome",
      "com.android.settings",
      "com.android.phone",
      "com.android.contacts",
    ];

    return systemPrefixes.some((prefix) => packageName.startsWith(prefix));
  },

  getFallbackApps(): IInstalledApp[] {
    return [];
  },

  getSuggestedAppsToBlock(): string[] {
    return [
      "com.instagram.android",
      "com.zhiliaoapp.musically",
      "com.google.android.youtube",
      "com.facebook.katana",
      "com.twitter.android",
      "com.snapchat.android",
      "com.reddit.frontpage",
      "com.discord",
    ];
  },
};
