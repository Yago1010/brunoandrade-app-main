import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import { useCallback, useState } from "react";

import type { RootStackParamList } from "../../../../app/navigation/navigationTypes";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import type { IProfileActionState, IProfileActionType } from "../types";

type RootNavigationProp = StackNavigationProp<RootStackParamList>;

export const useProfileActions = () => {
  const { logout } = useAuthState();
  const navigation = useNavigation<RootNavigationProp>();

  const [state, setState] = useState<IProfileActionState>({
    confirmModalVisible: false,
    confirmModalType: "logout",
  });

  const handleOpenConfirmModal = useCallback((type: IProfileActionType) => {
    setState({
      confirmModalVisible: true,
      confirmModalType: type,
    });
  }, []);

  const handleCloseConfirmModal = useCallback(() => {
    setState((prev) => ({
      ...prev,
      confirmModalVisible: false,
    }));
  }, []);

  const handleConfirmAction = useCallback(() => {
    if (state.confirmModalType === "deleteAccount") {
      logout();
      navigation.reset({
        index: 0,
        routes: [{ name: "NonAuth" }],
      });
    } else {
      logout();
    }
    handleCloseConfirmModal();
  }, [logout, navigation, state.confirmModalType, handleCloseConfirmModal]);

  return {
    confirmModalVisible: state.confirmModalVisible,
    confirmModalType: state.confirmModalType,
    handleOpenConfirmModal,
    handleCloseConfirmModal,
    handleConfirmAction,
  };
};
