import { useNavigation } from "@react-navigation/native";
import React from "react";

import { useModalState } from "../../stores/modalState";

import { SessionConflictModal } from "./SessionConflictModal";

export const GlobalModals: React.FC = () => {
  const navigation = useNavigation();
  const { sessionConflictVisible, hideSessionConflictModal } = useModalState();

  const handleSessionConflictConfirm = () => {
    hideSessionConflictModal();
    navigation.navigate("Welcome" as never);
  };

  return (
    <>
      <SessionConflictModal
        isVisible={sessionConflictVisible}
        onConfirm={handleSessionConflictConfirm}
      />
    </>
  );
};
