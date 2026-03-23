import { createStackNavigator } from "@react-navigation/stack";
import React from "react";

import { QuizScreen } from "../../features/nonAuth/quiz";
import { QuizAppSelection } from "../../features/nonAuth/quiz/components/QuizAppSelection";
import { WelcomeScreen } from "../../features/nonAuth/welcome";
import { useAuthState } from "../../stores/useFirebaseAuthState";

import { commonScreenOptions } from "./navigationConfig";
import type {
  NonAuthStackParamList,
  INonAuthNavigatorProps,
} from "./navigationTypes";

const Stack = createStackNavigator<NonAuthStackParamList>();

export const NonAuthNavigator: React.FC<INonAuthNavigatorProps> = ({
  onAuthRequired,
}) => {
  const { isAuthenticated, user } = useAuthState();

  const needsQuizOrPremium =
    isAuthenticated && user && (!user.quizCompleted || !user.isPremium);

  const initialRoute = needsQuizOrPremium ? "Quiz" : "Welcome";

  return (
    <Stack.Navigator
      screenOptions={commonScreenOptions}
      initialRouteName={initialRoute}
    >
      {/*Welcome Screen */}
      <Stack.Screen name="Welcome">
        {({ navigation }) => (
          <WelcomeScreen
            onNavigateToOnboarding={() => navigation.replace("Quiz")}
            onNavigateToAuth={onAuthRequired}
          />
        )}
      </Stack.Screen>

      {/*Quiz Screen */}
      <Stack.Screen name="Quiz" options={{ gestureEnabled: false }}>
        {({ navigation }) => <QuizScreen onNavigateToAuth={onAuthRequired} />}
      </Stack.Screen>

      {/*App Selection Screen */}
      <Stack.Screen name="AppSelection" options={{ gestureEnabled: false }}>
        {({ navigation }) => (
          <QuizAppSelection
            onComplete={() => {
              onAuthRequired();
            }}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
};
