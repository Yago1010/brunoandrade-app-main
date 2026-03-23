import {
  collection,
  doc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
  runTransaction,
} from "firebase/firestore";

import { db } from "../../app/config/firebase";

const REWARDS_COLLECTION = "rewards";

export interface IRewardImage {
  url: string;
  index: number;
}

export interface IRewardEarnedBy {
  userId: string;
  earnedAt: Timestamp;
}

export interface IReward {
  id: string;
  name: string;
  value: number;
  description?: string;
  imageUrl?: string;
  images?: IRewardImage[];
  earnedBy?: IRewardEarnedBy[];
  deleted?: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export const rewardService = {
  async getAllRewards(): Promise<IReward[]> {
    try {
      const rewardsRef = collection(db, REWARDS_COLLECTION);
      const q = query(rewardsRef, orderBy("createdAt", "asc"));
      const querySnapshot = await getDocs(q);
      const rewards: IReward[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data() as IReward;
        if (data.deleted !== true) {
          rewards.push({
            ...data,
            id: doc.id,
          });
        }
      });

      return rewards;
    } catch (error) {
      console.error("❌ [RewardService] Get all rewards error:", error);
      throw error;
    }
  },

  async getNextRewardForUser(userId: string): Promise<IReward | null> {
    try {
      const allRewards = await this.getAllRewards();

      for (const reward of allRewards) {
        const hasEarned = reward.earnedBy?.some(
          (entry) => entry.userId === userId
        );
        if (!hasEarned) {
          return reward;
        }
      }

      return null;
    } catch (error) {
      console.error(
        "❌ [RewardService] Get next reward for user error:",
        error
      );
      throw error;
    }
  },

  async grantRewardToUser(rewardId: string, userId: string): Promise<void> {
    try {
      await runTransaction(db, async (transaction) => {
        const rewardRef = doc(db, REWARDS_COLLECTION, rewardId);
        const rewardSnap = await transaction.get(rewardRef);

        if (!rewardSnap.exists()) {
          throw new Error(`Reward ${rewardId} not found`);
        }

        const reward = rewardSnap.data() as IReward;

        const hasEarned = reward.earnedBy?.some(
          (entry) => entry.userId === userId
        );

        if (hasEarned) {
          return;
        }

        const currentEarnedBy = reward.earnedBy || [];
        const uniqueEarnedBy = currentEarnedBy.filter(
          (entry, index, self) =>
            index === self.findIndex((e) => e.userId === entry.userId)
        );

        const newEarnedBy = [
          ...uniqueEarnedBy,
          {
            userId,
            earnedAt: Timestamp.now(),
          },
        ];

        transaction.update(rewardRef, {
          earnedBy: newEarnedBy,
          updatedAt: serverTimestamp(),
        });
      });
    } catch (error) {
      console.error("❌ [RewardService] Grant reward to user error:", error);
      throw error;
    }
  },

  async getEarnedRewardsForUser(userId: string): Promise<IReward[]> {
    try {
      const allRewards = await this.getAllRewards();

      const earnedRewards = allRewards.filter((reward) =>
        reward.earnedBy?.some((entry) => entry.userId === userId)
      );

      earnedRewards.sort((a, b) => {
        const aEarned = a.earnedBy?.find((e) => e.userId === userId);
        const bEarned = b.earnedBy?.find((e) => e.userId === userId);

        if (!aEarned || !bEarned) return 0;

        const aTime = aEarned.earnedAt.toMillis();
        const bTime = bEarned.earnedAt.toMillis();
        return bTime - aTime;
      });

      return earnedRewards;
    } catch (error) {
      console.error(
        "❌ [RewardService] Get earned rewards for user error:",
        error
      );
      throw error;
    }
  },

  getRewardImageByIndex(reward: IReward, index: number): string | null {
    if (!reward.images || reward.images.length === 0) {
      return reward.imageUrl || null;
    }

    const sortedImages = [...reward.images].sort((a, b) => a.index - b.index);

    const image = sortedImages.find((img) => img.index === index);
    return image?.url || null;
  },

  getHighestIndexImage(reward: IReward): string | null {
    if (!reward.images || reward.images.length === 0) {
      return reward.imageUrl || null;
    }

    const sortedImages = [...reward.images].sort((a, b) => b.index - a.index);
    return sortedImages[0]?.url || null;
  },
};
