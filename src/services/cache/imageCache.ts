import * as FileSystem from "expo-file-system";
import { MMKV } from "react-native-mmkv";

interface ICachedImage {
  localPath: string;
  originalUrl: string;
  timestamp: number;
}

const storage = new MMKV({
  id: "image-cache",
  encryptionKey: "image-cache-key",
});

const CACHE_DIR = `${FileSystem.cacheDirectory}reward-images/`;
const CACHE_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000;

class ImageCacheService {
  private getCacheKey(url: string): string {
    return `img_${url.replace(/[^a-zA-Z0-9]/g, "_")}`;
  }

  private async ensureCacheDir(): Promise<void> {
    const dirInfo = await FileSystem.getInfoAsync(CACHE_DIR);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(CACHE_DIR, { intermediates: true });
    }
  }

  private isExpired(timestamp: number): boolean {
    return Date.now() - timestamp > CACHE_EXPIRY_MS;
  }

  private getFileNameFromUrl(url: string): string {
    try {
      const urlObj = new URL(url);
      const pathname = urlObj.pathname;
      const fileName = pathname.split("/").pop() || "image";
      const cleanFileName = fileName.split("?")[0];
      if (!cleanFileName.includes(".")) {
        return `${cleanFileName}.jpg`;
      }
      return cleanFileName;
    } catch {
      const hash = url
        .split("")
        .reduce((acc, char) => acc + char.charCodeAt(0), 0)
        .toString(36);
      return `${hash}.jpg`;
    }
  }

  async getCachedImageUrl(url: string): Promise<string> {
    if (!url) return url;

    try {
      const cacheKey = this.getCacheKey(url);
      const cached = storage.getString(cacheKey);

      if (cached) {
        const parsed: ICachedImage = JSON.parse(cached);

        if (this.isExpired(parsed.timestamp)) {
          try {
            await FileSystem.deleteAsync(parsed.localPath, {
              idempotent: true,
            });
          } catch {
            //Silently fail
          }
          storage.delete(cacheKey);
        } else {
          const fileInfo = await FileSystem.getInfoAsync(parsed.localPath);
          if (fileInfo.exists) {
            return parsed.localPath;
          } else {
            storage.delete(cacheKey);
          }
        }
      }

      this.downloadAndCacheImage(url).catch(() => {
        //Silently fail
      });

      return url;
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [ImageCache] Erro ao obter imagem do cache:", error);
      return url;
    }
  }

  private async downloadAndCacheImage(url: string): Promise<string> {
    try {
      await this.ensureCacheDir();

      const fileName = this.getFileNameFromUrl(url);
      const localPath = `${CACHE_DIR}${fileName}`;

      const fileInfo = await FileSystem.getInfoAsync(localPath);
      if (fileInfo.exists) {
        const cacheKey = this.getCacheKey(url);
        const cached: ICachedImage = {
          localPath,
          originalUrl: url,
          timestamp: Date.now(),
        };
        storage.set(cacheKey, JSON.stringify(cached));
        return localPath;
      }

      const downloadResult = await FileSystem.downloadAsync(url, localPath);

      if (downloadResult.status === 200) {
        const cacheKey = this.getCacheKey(url);
        const cached: ICachedImage = {
          localPath: downloadResult.uri,
          originalUrl: url,
          timestamp: Date.now(),
        };
        storage.set(cacheKey, JSON.stringify(cached));
        return downloadResult.uri;
      } else {
        throw new Error(`Download failed with status ${downloadResult.status}`);
      }
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [ImageCache] Erro ao baixar imagem:", error);
      throw error;
    }
  }

  async clearCache(): Promise<void> {
    try {
      const dirInfo = await FileSystem.getInfoAsync(CACHE_DIR);
      if (dirInfo.exists) {
        await FileSystem.deleteAsync(CACHE_DIR, { idempotent: true });
      }

      storage.clearAll();
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [ImageCache] Erro ao limpar cache:", error);
    }
  }

  async preloadImage(url: string): Promise<string | null> {
    try {
      return await this.downloadAndCacheImage(url);
    } catch (error) {
      //eslint-disable-next-line no-console
      console.error("❌ [ImageCache] Erro ao pré-carregar imagem:", error);
      return null;
    }
  }
}

export const imageCache = new ImageCacheService();
