export interface IPurchaseProduct {
  identifier: string;
  description: string;
  title: string;
  price: number;
  priceString: string;
  currencyCode: string;
  introPrice?: {
    price: number;
    priceString: string;
    cycles: number;
    period: number;
    periodUnit: string;
    periodNumberOfUnits: number;
  };
  discounts: {
    identifier: string;
    price: number;
    priceString: string;
    cycles: number;
    period: number;
    periodUnit: string;
    periodNumberOfUnits: number;
  }[];
}

export interface IPurchaseTransaction {
  transactionId: string;
  productId: string;
  purchaseDate: string;
  transactionState: "pending" | "purchased" | "failed" | "restored";
}

export interface IPurchaseState {
  isProcessing: boolean;
  currentTransaction?: IPurchaseTransaction;
  error?: string;
  products: IPurchaseProduct[];
}

export type PurchaseResult =
  | { success: true; customerInfo: unknown }
  | { success: false; error: string; userCancelled?: boolean };
