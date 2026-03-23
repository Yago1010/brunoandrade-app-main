import { Timestamp } from "firebase/firestore";
import { useCallback, useState } from "react";
import Purchases from "react-native-purchases";

import { firestoreService } from "../../../../services/firebase/firestoreService";
import { leadService } from "../../../../services/firebase/leadService";
import {
  oauthService,
  IOAuthResult,
} from "../../../../services/firebase/oauthService";
import { purchaseController } from "../../../../services/purchase/purchaseController";
import { useI18n } from "../../../../shared/i18n";
import { useLeadState } from "../../../../stores/leadState";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import { useQuizState } from "../../quiz/store/quizState";

export const useOAuthAuth = () => {
  const { t } = useI18n();
  const { login, clearAuth } = useAuthState();
  const { appId } = useLeadState();
  const { setData, setCurrentStep } = useQuizState();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const authenticateWithOAuth = useCallback(
    async (
      provider: "apple" | "google",
      onSuccess: () => void,
      onNavigateToQuiz: () => void
    ) => {
      setIsLoading(true);
      setError(null);

      try {
        clearAuth();

        const oauthResult: IOAuthResult = await (provider === "apple"
          ? oauthService.signInWithApple()
          : oauthService.signInWithGoogle());

        let userProfile = await firestoreService.getUserProfile(
          oauthResult.uid
        );
        let needsQuiz = false;

        if (!userProfile) {
          let leadData = null;

          if (oauthResult.email) {
            leadData = await leadService.getLeadByEmail(oauthResult.email);
          }

          if (!leadData && appId) {
            leadData = await leadService.getLeadByAppId(appId);
          }

          if (leadData) {
            await firestoreService.createUserProfileFromLead(
              oauthResult.uid,
              oauthResult.email || leadData.email || "",
              oauthResult.name || leadData.name || ""
            );

            await leadService.markAsConverted(
              oauthResult.email || leadData.email || "",
              oauthResult.uid,
              leadData.appId
            );

            const hasQuizData =
              leadData.quizResponses &&
              Object.keys(leadData.quizResponses).length > 0 &&
              leadData.quizCompletedAt;
            needsQuiz = !hasQuizData;
          } else {
            await firestoreService.createUserProfile(
              oauthResult.uid,
              oauthResult.email || "",
              oauthResult.name || ""
            );

            if (appId) {
              await leadService.createLead(
                appId,
                oauthResult.email,
                oauthResult.name
              );
            }

            needsQuiz = true;
          }

          userProfile = await firestoreService.getUserProfile(oauthResult.uid);

          if (userProfile) {
            const shouldNeedQuiz = !userProfile.quizCompleted;
            needsQuiz = shouldNeedQuiz;
          }
        } else {
          const updates: any = {};

          if (oauthResult.name && !userProfile.displayName) {
            updates.displayName = oauthResult.name;
          }

          if (oauthResult.email && !userProfile.email) {
            updates.email = oauthResult.email;
          }

          let leadData: any = null;
          if (appId) {
            leadData = await leadService.getLeadByAppId(appId);
          }
          if (!leadData && oauthResult.email) {
            leadData = await leadService.getLeadByEmail(oauthResult.email);
          }

          const hasQuizData =
            leadData?.quizCompletedAt &&
            leadData.quizResponses &&
            Object.keys(leadData.quizResponses).length > 0;

          if (hasQuizData && !userProfile.quizCompleted) {
            updates.quizCompleted = true;
            updates.quizData = {
              responses: leadData.quizResponses,
              completedAt: leadData.quizCompletedAt,
            };
          }

          if (Object.keys(updates).length > 0) {
            await firestoreService.updateUserProfile(oauthResult.uid, updates);
            userProfile = await firestoreService.getUserProfile(
              oauthResult.uid
            );
          }

          needsQuiz = !userProfile?.quizCompleted;
        }

        if (needsQuiz) {
          let appleName: string | undefined = undefined;

          if (provider === "apple") {
            appleName = oauthResult.name;
          }

          if (
            provider === "apple" &&
            appleName &&
            appleName.trim().length >= 2
          ) {
            setData("name", appleName.trim());
            setCurrentStep(1);
          }

          setIsLoading(false);
          onNavigateToQuiz();
          return;
        }

        const userData = {
          id: oauthResult.uid,
          email: oauthResult.email || userProfile?.email || "",
          name: oauthResult.name || userProfile?.displayName || "User",
          avatar: userProfile?.photoURL || undefined,
          app_id: userProfile?.appId || oauthResult.uid,
          subscription_active: userProfile?.isPremium || false,
          subscription_trial: false,
          subscription_expires_at: "",
          quizCompleted: userProfile?.quizCompleted || false,
          isPremium: userProfile?.isPremium || false,
        };

        login(oauthResult.uid, userData);
        setIsLoading(false);
        onSuccess();

        try {
          await Purchases.logIn(oauthResult.uid);
        } catch {
          //Silently fail
        }

        purchaseController
          .syncSubscriptionStatus(oauthResult.uid)
          .then(async () => {
            const hasActiveSubscription =
              await purchaseController.checkSubscriptionStatus();
            if (hasActiveSubscription) {
              const currentProfile = await firestoreService.getUserProfile(
                oauthResult.uid
              );
              const updates: Partial<any> = {};

              if (currentProfile && !currentProfile.quizCompleted) {
                updates.quizCompleted = true;
              }

              if (currentProfile && !currentProfile.isPremium) {
                updates.isPremium = true;
              }

              const needsSubscriptionData =
                !currentProfile?.subscriptionStatus ||
                !currentProfile?.subscriptionStartedAt ||
                !currentProfile?.subscriptionExpiresAt;

              if (needsSubscriptionData) {
                try {
                  const customerInfo =
                    await purchaseController.getCustomerInfo();
                  const entitlementIds = Object.keys(
                    customerInfo.entitlements.active
                  );

                  if (entitlementIds.length > 0) {
                    const latestExpirationDate =
                      customerInfo.entitlements.active[entitlementIds[0]]
                        ?.expirationDate;
                    const originalPurchaseDate =
                      customerInfo.entitlements.active[entitlementIds[0]]
                        ?.originalPurchaseDate;

                    await firestoreService.updatePremiumStatus(
                      oauthResult.uid,
                      true,
                      {
                        status: "active",
                        startedAt: originalPurchaseDate
                          ? Timestamp.fromDate(new Date(originalPurchaseDate))
                          : Timestamp.now(),
                        expiresAt: latestExpirationDate
                          ? Timestamp.fromDate(new Date(latestExpirationDate))
                          : undefined,
                      }
                    );
                  }
                } catch {
                  //Silently fail
                }
              }

              if (Object.keys(updates).length > 0) {
                await firestoreService.updateUserProfile(
                  oauthResult.uid,
                  updates
                );
              }
            }
          })
          .catch(() => {
            //Silently fail
          });
      } catch (error: any) {
        setIsLoading(false);

        let errorMessage = t("auth.validation.authError");
        if (error.message) {
          errorMessage = error.message;
        }

        setError(errorMessage);
        throw new Error(errorMessage);
      }
    },
    [login, clearAuth, appId, t, setData, setCurrentStep]
  );

  return {
    isLoading,
    error,
    setError,
    authenticateWithOAuth,
  };
};
