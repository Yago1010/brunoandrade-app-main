import Superwall, {
  SubscriptionStatus as SuperwallStatus,
} from "@superwall/react-native-superwall";
import { Timestamp } from "firebase/firestore";
import Purchases from "react-native-purchases";

import type { ICustomerInfo } from "../../shared/types";
import { firestoreService } from "../firebase/firestoreService";

class PurchaseController {
  private static instance: PurchaseController;
  private isInitialized = false;

  private constructor() {}

  static getInstance(): PurchaseController {
    if (!PurchaseController.instance) {
      PurchaseController.instance = new PurchaseController();
    }
    return PurchaseController.instance;
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      Purchases.addCustomerInfoUpdateListener(this.handleCustomerInfoUpdate);

      await this.syncSubscriptionStatus();

      this.isInitialized = true;
    } catch {
      this.isInitialized = false;
    }
  }

  async resetIdentity(): Promise<void> {
    try {
      await Purchases.logOut();
    } catch {}
  }

  async syncSubscriptionStatus(userId?: string): Promise<void> {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      const hasActiveEntitlements =
        Object.keys(customerInfo.entitlements.active).length > 0;

      const entitlementIds = Object.keys(customerInfo.entitlements.active);

      await Superwall.shared.setSubscriptionStatus(
        hasActiveEntitlements
          ? SuperwallStatus.Active(entitlementIds)
          : SuperwallStatus.Inactive()
      );

      if (userId && hasActiveEntitlements) {
        const latestExpirationDate =
          customerInfo.entitlements.active[entitlementIds[0]]?.expirationDate;

        await firestoreService.updatePremiumStatus(userId, true, {
          status: "active",
          startedAt: Timestamp.now(),
          expiresAt: latestExpirationDate
            ? Timestamp.fromDate(new Date(latestExpirationDate))
            : undefined,
        });
      }
    } catch (error) {
      console.error(
        "❌ [PurchaseController] Error syncing subscription:",
        error
      );
    }
  }

  private handleCustomerInfoUpdate = async (): Promise<void> => {
    await this.syncSubscriptionStatus();
  };

  async getCustomerInfo(): Promise<ICustomerInfo> {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      return customerInfo as unknown as ICustomerInfo;
    } catch (error) {
      throw error;
    }
  }

  async checkSubscriptionStatus(): Promise<boolean> {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      return Object.keys(customerInfo.entitlements.active).length > 0;
    } catch {
      return false;
    }
  }
}

export const purchaseController = PurchaseController.getInstance();
