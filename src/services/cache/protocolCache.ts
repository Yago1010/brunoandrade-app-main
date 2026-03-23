import { MMKV } from "react-native-mmkv";

import type { IProtocol } from "../firebase/protocolService";

interface ICachedProtocols {
  data: IProtocol[];
  timestamp: number;
}

const storage = new MMKV({
  id: "protocol-cache",
  encryptionKey: "protocol-cache-key",
});

const PROTOCOLS_KEY = "protocols";
const CACHE_EXPIRY_MS = 24 * 60 * 60 * 1000;

class ProtocolCacheService {
  private isExpired(timestamp: number): boolean {
    return Date.now() - timestamp > CACHE_EXPIRY_MS;
  }

  saveProtocols(protocols: IProtocol[]): void {
    try {
      const cached: ICachedProtocols = {
        data: protocols,
        timestamp: Date.now(),
      };
      storage.set(PROTOCOLS_KEY, JSON.stringify(cached));
    } catch (error) {
      console.error("❌ [ProtocolCache] Error saving protocols:", error);
    }
  }

  getProtocols(): IProtocol[] | null {
    try {
      const cached = storage.getString(PROTOCOLS_KEY);
      if (!cached) {
        return null;
      }

      const parsed: ICachedProtocols = JSON.parse(cached);

      if (this.isExpired(parsed.timestamp)) {
        storage.delete(PROTOCOLS_KEY);
        return null;
      }

      return parsed.data;
    } catch (error) {
      console.error("❌ [ProtocolCache] Error getting protocols:", error);
      return null;
    }
  }

  clearProtocols(): void {
    try {
      storage.delete(PROTOCOLS_KEY);
    } catch (error) {
      console.error("❌ [ProtocolCache] Error clearing cache:", error);
    }
  }

  hasValidProtocols(): boolean {
    const protocols = this.getProtocols();
    return protocols !== null && protocols.length > 0;
  }
}

export const protocolCache = new ProtocolCacheService();








