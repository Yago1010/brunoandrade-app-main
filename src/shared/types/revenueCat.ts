export interface IEntitlement {
  identifier: string;
  isActive: boolean;
  willRenew: boolean;
  periodType: string;
  latestPurchaseDate: string;
  originalPurchaseDate: string;
  expirationDate?: string;
  store: string;
  productIdentifier: string;
  isSandbox: boolean;
  unsubscribeDetectedAt?: string;
  billingIssueDetectedAt?: string;
}

export interface ICustomerInfo {
  originalAppUserId: string;
  firstSeen: string;
  originalApplicationVersion?: string;
  originalPurchaseDate?: string;
  managementURL?: string;
  nonSubscriptionTransactions: unknown[];
  activeSubscriptions: string[];
  allPurchasedProductIdentifiers: string[];
  latestExpirationDate?: string;
  entitlements: {
    all: Record<string, IEntitlement>;
    active: Record<string, IEntitlement>;
  };
}

export interface IPackage {
  identifier: string;
  packageType: string;
  product: {
    identifier: string;
    description: string;
    title: string;
    price: number;
    priceString: string;
    currencyCode: string;
  };
}

export interface IOfferings {
  current?: {
    identifier: string;
    serverDescription: string;
    availablePackages: IPackage[];
  };
  all: Record<
    string,
    {
      identifier: string;
      serverDescription: string;
      availablePackages: IPackage[];
    }
  >;
}

export enum SubscriptionStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  UNKNOWN = "UNKNOWN",
}
