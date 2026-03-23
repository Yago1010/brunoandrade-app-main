import { MMKV } from "react-native-mmkv";

interface ICachedUserProfile {
  photoURL: string | null;
  userId: string;
  timestamp: number;
}

const storage = new MMKV({
  id: "user-profile-cache",
  encryptionKey: "user-profile-cache-key",
});

const PROFILE_PREFIX = "user_profile_";
const CACHE_EXPIRY_MS = 60 * 60 * 1000;

class UserProfileCacheService {
  private getKey(userId: string): string {
    return `${PROFILE_PREFIX}${userId}`;
  }

  private isExpired(timestamp: number): boolean {
    return Date.now() - timestamp > CACHE_EXPIRY_MS;
  }

  saveUserPhoto(userId: string, photoURL: string | null): void {
    try {
      const cached: ICachedUserProfile = {
        photoURL,
        userId,
        timestamp: Date.now(),
      };
      const key = this.getKey(userId);
      storage.set(key, JSON.stringify(cached));
    } catch (error) {
      console.error("❌ [UserProfileCache] Error saving photo:", error);
    }
  }

  getUserPhoto(userId: string): string | null {
    try {
      const key = this.getKey(userId);
      const cached = storage.getString(key);
      if (!cached) {
        return null;
      }

      const parsed: ICachedUserProfile = JSON.parse(cached);

      if (this.isExpired(parsed.timestamp)) {
        storage.delete(key);
        return null;
      }

      return parsed.photoURL;
    } catch (error) {
      console.error("❌ [UserProfileCache] Error getting photo:", error);
      return null;
    }
  }

  clearUserPhoto(userId: string): void {
    try {
      const key = this.getKey(userId);
      storage.delete(key);
    } catch (error) {
      console.error("❌ [UserProfileCache] Error clearing cache:", error);
    }
  }

  hasValidPhoto(userId: string): boolean {
    const photoURL = this.getUserPhoto(userId);
    return photoURL !== null;
  }
}

export const userProfileCache = new UserProfileCacheService();








