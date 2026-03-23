import {
  collection,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  Timestamp,
  arrayUnion,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../app/config/firebase";

import { firestoreService } from "./firestoreService";

const MARKETPLACE_COLLECTION = "marketplace";

export interface IMarketplaceItem {
  id: string;
  owner: string;
  name: string;
  description: string;
  value: number;
  type: "video" | "presencialEvent" | "onlineEvent" | "community";
  imageUrl?: string;
  videoUrl?: string;
  eventDate?: Timestamp;
  eventTime?: string;
  eventLocation?: string;
  onlineEventLink?: string;
  onlineEventTime?: string;
  communityLink?: string;
  communityName?: string;

  purchasedBy?: {
    userId: string;
    purchasedAt: Timestamp;
  }[];

  deleted?: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface IPurchaseResult {
  success: boolean;
  newBalance: number;
  error?: string;
}

class MarketplaceService {
  async getAvailableItems(): Promise<IMarketplaceItem[]> {
    try {
      const querySnapshot = await getDocs(
        collection(db, MARKETPLACE_COLLECTION)
      );
      const items: IMarketplaceItem[] = [];

      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (data.deleted !== true) {
          items.push({
            id: docSnap.id,
            ...data,
          } as IMarketplaceItem);
        }
      });

      items.sort((a, b) => {
        const aTime = a.createdAt?.toMillis() || 0;
        const bTime = b.createdAt?.toMillis() || 0;
        return bTime - aTime;
      });

      return items;
    } catch (error) {
      console.error("❌ [Marketplace] Error getting items:", error);
      throw error;
    }
  }

  async getItemById(itemId: string): Promise<IMarketplaceItem | null> {
    try {
      const itemRef = doc(db, MARKETPLACE_COLLECTION, itemId);
      const itemSnap = await getDoc(itemRef);

      if (!itemSnap.exists()) {
        return null;
      }

      return {
        id: itemSnap.id,
        ...itemSnap.data(),
      } as IMarketplaceItem;
    } catch (error) {
      console.error("❌ [Marketplace] Error getting item:", error);
      throw error;
    }
  }

  async hasUserPurchasedItem(itemId: string, userId: string): Promise<boolean> {
    try {
      const item = await this.getItemById(itemId);
      if (!item || !item.purchasedBy) {
        return false;
      }

      return item.purchasedBy.some((purchase) => purchase.userId === userId);
    } catch (error) {
      console.error("❌ [Marketplace] Error checking purchase:", error);
      return false;
    }
  }

  async getPurchasedItems(userId: string): Promise<IMarketplaceItem[]> {
    try {
      const allItems = await this.getAvailableItems();
      const purchasedItems: IMarketplaceItem[] = [];

      for (const item of allItems) {
        if (item.purchasedBy) {
          const hasPurchased = item.purchasedBy.some(
            (purchase) => purchase.userId === userId
          );
          if (hasPurchased) {
            purchasedItems.push(item);
          }
        }
      }

      purchasedItems.sort((a, b) => {
        const aPurchase = a.purchasedBy?.find((p) => p.userId === userId);
        const bPurchase = b.purchasedBy?.find((p) => p.userId === userId);

        if (!aPurchase || !bPurchase) return 0;

        const aTime = aPurchase.purchasedAt?.toMillis() || 0;
        const bTime = bPurchase.purchasedAt?.toMillis() || 0;
        return bTime - aTime;
      });

      return purchasedItems;
    } catch (error) {
      console.error("❌ [Marketplace] Error getting purchased items:", error);
      throw error;
    }
  }

  async purchaseItem(itemId: string, userId: string): Promise<IPurchaseResult> {
    try {
      const item = await this.getItemById(itemId);
      if (!item) {
        return {
          success: false,
          newBalance: 0,
          error: "Item não encontrado",
        };
      }

      const hasPurchased = await this.hasUserPurchasedItem(itemId, userId);
      if (hasPurchased) {
        return {
          success: false,
          newBalance: 0,
          error: "Você já comprou este item",
        };
      }

      const userProfile = await firestoreService.getUserProfile(userId);
      const currentBalance = userProfile?.balance || 0;

      if (currentBalance < item.value) {
        return {
          success: false,
          newBalance: currentBalance,
          error: "Saldo insuficiente",
        };
      }

      const itemRef = doc(db, MARKETPLACE_COLLECTION, itemId);
      await updateDoc(itemRef, {
        purchasedBy: arrayUnion({
          userId,
          purchasedAt: Timestamp.now(),
        }),
        updatedAt: serverTimestamp(),
      });

      const newBalance = currentBalance - item.value;
      await firestoreService.updateUserBalance(userId, newBalance);

      return {
        success: true,
        newBalance,
      };
    } catch (error) {
      console.error("❌ [Marketplace] Error purchasing item:", error);
      return {
        success: false,
        newBalance: 0,
        error: error instanceof Error ? error.message : "Erro ao comprar item",
      };
    }
  }
}

export const marketplaceService = new MarketplaceService();
