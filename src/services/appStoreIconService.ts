interface IAppStoreSearchResult {
  resultCount: number;
  results: {
    trackId: number;
    bundleId: string;
    trackName: string;
    artworkUrl60: string;
    artworkUrl100: string;
    artworkUrl512: string;
  }[];
}

const BUNDLE_TO_SEARCH_TERM: Record<string, string> = {
  "com.burbn.instagram": "instagram",
  "com.zhiliaoapp.musically": "tiktok",
  "com.google.ios.youtube": "youtube",
  "com.facebook.Facebook": "facebook",
  "com.atebits.Tweetie2": "twitter",
  "net.whatsapp.WhatsApp": "whatsapp",
  "com.spotify.client": "spotify",
  "com.netflix.Netflix": "netflix",
  "com.toyopagroup.picaboo": "snapchat",
  "com.reddit.Reddit": "reddit",
  "ph.telegra.Telegraph": "telegram",
  "com.hammerandchisel.discord": "discord",
  pinterest: "pinterest",
  "com.linkedin.LinkedIn": "linkedin",
  "tv.twitch": "twitch",
  "com.amazon.Amazon": "amazon",
  "com.google.Gmail": "gmail",
  "com.google.chrome.ios": "google chrome",
  "com.apple.mobilesafari": null,
  "com.apple.MobileSMS": null,
};

const iconCache: Map<string, string> = new Map();

export const appStoreIconService = {
  async getAppIcon(bundleId: string): Promise<string | null> {
    try {
      if (iconCache.has(bundleId)) {
        return iconCache.get(bundleId) || null;
      }

      const searchTerm = BUNDLE_TO_SEARCH_TERM[bundleId];
      if (searchTerm === null) {
        return this.getAppleAppIcon(bundleId);
      }

      const term = searchTerm || bundleId;
      const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=software&limit=1`;

      const response = await fetch(url);
      const data: IAppStoreSearchResult = await response.json();

      if (data.resultCount > 0 && data.results[0]) {
        const app = data.results[0];
        const iconUrl =
          app.artworkUrl512 || app.artworkUrl100 || app.artworkUrl60;

        iconCache.set(bundleId, iconUrl);

        return iconUrl;
      }

      return null;
    } catch (error) {
      console.error(
        `❌ [AppStoreIcon] Error fetching icon for ${bundleId}:`,
        error
      );
      return null;
    }
  },

  getAppleAppIcon(bundleId: string): string {
    const appleIcons: Record<string, string> = {
      "com.apple.mobilesafari": "🧭",
      "com.apple.MobileSMS": "💬",
      "com.apple.mobilemail": "📧",
      "com.apple.mobilephone": "📞",
      "com.apple.Music": "🎵",
      "com.apple.Photos": "🖼️",
      "com.apple.camera": "📷",
      "com.apple.Maps": "🗺️",
    };

    return appleIcons[bundleId] || "📱";
  },

  async getMultipleAppIcons(
    bundleIds: string[]
  ): Promise<Record<string, string>> {
    const promises = bundleIds.map(async (bundleId) => {
      const icon = await this.getAppIcon(bundleId);
      return { bundleId, icon };
    });

    const results = await Promise.all(promises);

    const iconMap: Record<string, string> = {};
    results.forEach(({ bundleId, icon }) => {
      if (icon) {
        iconMap[bundleId] = icon;
      }
    });

    return iconMap;
  },

  clearCache() {
    iconCache.clear();
  },
};
