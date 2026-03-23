import { useCallback, useState } from "react";

import { useProfileActions } from "./useProfileActions";

export const useProfile = () => {
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const {
    confirmModalVisible,
    confirmModalType,
    handleOpenConfirmModal,
    handleCloseConfirmModal,
    handleConfirmAction,
  } = useProfileActions();

  const handleOpenEditProfile = useCallback(() => {
    setShowEditProfile(true);
  }, []);

  const handleCloseEditProfile = useCallback(() => {
    setShowEditProfile(false);
  }, []);

  const handleOpenLanguageModal = useCallback(() => {
    setShowLanguageModal(true);
  }, []);

  const handleCloseLanguageModal = useCallback(() => {
    setShowLanguageModal(false);
  }, []);

  const handleOpenTerms = useCallback(() => {
    setShowTerms(true);
  }, []);

  const handleCloseTerms = useCallback(() => {
    setShowTerms(false);
  }, []);

  return {
    confirmModalVisible,
    confirmModalType,
    showEditProfile,
    showLanguageModal,
    showTerms,
    handleOpenConfirmModal,
    handleCloseConfirmModal,
    handleConfirmAction,
    handleOpenEditProfile,
    handleCloseEditProfile,
    handleOpenLanguageModal,
    handleCloseLanguageModal,
    handleOpenTerms,
    handleCloseTerms,
  };
};
