import { MMKV } from "react-native-mmkv";

import type { IReward } from "../firebase/rewardService";

interface IBlockedApp {
  id: string;
  name: string;
  icon?: string;
  iconUrl?: string;
}

interface ICachedRewardsScreenData {
  completedTasks: string[];
  currentReward: IReward | null;
  todayEarnedReward: IReward | null | undefined;
  earnedRewards: IReward[];
  balance: number;
  currentDay: number;
  blockedApps: IBlockedApp[];
  timestamp: number;
}

const storage = new MMKV({
  id: "rewards-screen-cache",
  encryptionKey: "rewards-screen-cache-key",
});

const REWARDS_SCREEN_KEY = "rewards_screen_data";
const CACHE_EXPIRY_MS = 10 * 60 * 1000;

class RewardsScreenCacheService {
  private getKey(userId: string): string {
    return `${REWARDS_SCREEN_KEY}_${userId}`;
  }

  private isExpired(timestamp: number): boolean {
    return Date.now() - timestamp > CACHE_EXPIRY_MS;
  }

  saveData(
    userId: string,
    data: Omit<ICachedRewardsScreenData, "timestamp">
  ): void {
    try {
      const cached: ICachedRewardsScreenData = {
        ...data,
        timestamp: Date.now(),
      };
      const key = this.getKey(userId);
      storage.set(key, JSON.stringify(cached));
    } catch (error) {
      console.error("❌ [RewardsScreenCache] Error saving data:", error);
    }
  }

  getData(userId: string): Omit<ICachedRewardsScreenData, "timestamp"> | null {
    try {
      const key = this.getKey(userId);
      const cached = storage.getString(key);
      if (!cached) {
        return null;
      }

      const parsed: ICachedRewardsScreenData = JSON.parse(cached);

      if (this.isExpired(parsed.timestamp)) {
        storage.delete(key);
        return null;
      }

      const { timestamp, ...data } = parsed;
      return data;
    } catch (error) {
      console.error("❌ [RewardsScreenCache] Error getting data:", error);
      return null;
    }
  }

  clearData(userId: string): void {
    try {
      const key = this.getKey(userId);
      storage.delete(key);
    } catch (error) {
      console.error("❌ [RewardsScreenCache] Error clearing cache:", error);
    }
  }

  hasValidData(userId: string): boolean {
    const data = this.getData(userId);
    return data !== null;
  }
}

export const rewardsScreenCache = new RewardsScreenCacheService();
