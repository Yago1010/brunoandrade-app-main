import { protocolCache } from "../cache/protocolCache";
import { imageCache } from "../cache/imageCache";
import { protocolService, type IProtocol } from "../firebase/protocolService";

class ProtocolPreloadService {
  private isPreloading = false;
  private preloadPromise: Promise<void> | null = null;

  async preloadProtocolsAndImages(): Promise<boolean> {
    if (this.isPreloading && this.preloadPromise) {
      return this.preloadPromise.then(() => true).catch(() => false);
    }

    const cachedProtocols = protocolCache.getProtocols();
    if (cachedProtocols && cachedProtocols.length > 0) {
      this.preloadPromise = this.preloadImages(cachedProtocols);
      this.isPreloading = true;
      return this.preloadPromise
        .then(() => {
          this.isPreloading = false;
          return true;
        })
        .catch(() => {
          this.isPreloading = false;
          return false;
        });
    }

    this.isPreloading = true;
    this.preloadPromise = this.preloadEverything();

    return this.preloadPromise
      .then(() => {
        this.isPreloading = false;
        return true;
      })
      .catch(() => {
        this.isPreloading = false;
        return false;
      });
  }

  private async preloadEverything(): Promise<void> {
    try {
      const protocols = await protocolService.getAllProtocols();

      protocolCache.saveProtocols(protocols);

      await this.preloadImages(protocols);
    } catch (error) {
      console.error("❌ [ProtocolPreload] Erro ao pré-carregar tudo:", error);
      throw error;
    }
  }

  private async preloadImages(protocols: IProtocol[]): Promise<void> {
    const protocolsWithImages = protocols.filter(
      (p) => p.imageUrl && p.imageUrl.trim() !== ""
    );

    if (protocolsWithImages.length === 0) {
      return;
    }

    const BATCH_SIZE = 5;
    const imageUrls = protocolsWithImages.map((p) => p.imageUrl!);

    for (let i = 0; i < imageUrls.length; i += BATCH_SIZE) {
      const batch = imageUrls.slice(i, i + BATCH_SIZE);
      const batchPromises = batch.map((url) =>
        imageCache.preloadImage(url).catch(() => {
          return null;
        })
      );

      await Promise.all(batchPromises);
    }
  }

  isPreloadingInProgress(): boolean {
    return this.isPreloading;
  }
}

export const protocolPreloadService = new ProtocolPreloadService();

