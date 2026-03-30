import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import { StyleSheet, View } from "react-native";

import {
  AlarmTimeEditScreen,
  DailyJournalScreen,
  HomeScreen,
  PostPurchaseOnboarding,
  TaskTimerScreen,
} from "../../features/auth/home";
import { ManageAppsScreen } from "../../features/auth/manageApps";
import {
  MarketplaceScreen,
  PurchasedItemDetailsScreen,
} from "../../features/auth/marketplace";
import { ProfileScreen } from "../../features/auth/profile";
import { RewardsScreen } from "../../features/auth/rewards";
import { QuizAppSelection } from "../../features/nonAuth/quiz/components/QuizAppSelection";
import { TabBar } from "../../shared/tabBar";

import {
  fadeStyleInterpolator,
} from "./navigationConfig";
import type {
  AuthStackParamList,
  IAuthNavigatorProps,
} from "./navigationTypes";

const Stack = createStackNavigator<AuthStackParamList>();

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentWrapper: {
    flex: 1,
    paddingBottom: 80,
  },
});

/**
 * Wrapper component that includes TabBar inside navigation context
 */
const ScreenWithTabBar: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>{children}</View>
      <TabBar />
    </View>
  );
};

/**
 * Higher-order component that wraps a screen with TabBar
 */
const withTabBar = (Component: React.ComponentType) => {
  const WrappedComponent = (props: Record<string, unknown>) => (
    <ScreenWithTabBar>
      <Component {...props} />
    </ScreenWithTabBar>
  );
  WrappedComponent.displayName = `withTabBar(${Component.displayName || Component.name})`;
  return WrappedComponent;
};

export const AuthNavigator: React.FC<IAuthNavigatorProps> = ({ onLogout }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: "transparent" },
        cardStyleInterpolator: fadeStyleInterpolator,
      }}
      initialRouteName="Home"
    >
      <Stack.Screen
        name="PostPurchaseOnboarding"
        component={PostPurchaseOnboarding}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen name="Home" component={withTabBar(HomeScreen)} />
      <Stack.Screen name="Rewards" component={withTabBar(RewardsScreen)} />
      <Stack.Screen name="Profile" component={withTabBar(ProfileScreen)} />
      <Stack.Screen name="ManageApps" component={ManageAppsScreen} />
      <Stack.Screen name="Marketplace" component={MarketplaceScreen} />
      <Stack.Screen
        name="PurchasedItemDetails"
        component={PurchasedItemDetailsScreen}
      />
      <Stack.Screen name="TaskTimer" component={withTabBar(TaskTimerScreen)} />
      <Stack.Screen
        name="DailyJournal"
        component={withTabBar(DailyJournalScreen)}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen
        name="AlarmTimeEdit"
        component={withTabBar(AlarmTimeEditScreen)}
      />
      <Stack.Screen name="AppSelection" options={{ gestureEnabled: false }}>
        {({ navigation }) => (
          <QuizAppSelection
            onComplete={() => {
              navigation.navigate("Home");
            }}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
};
