import { create } from "zustand";

interface IModalState {
  sessionConflictVisible: boolean;
  showSessionConflictModal: () => void;
  hideSessionConflictModal: () => void;
  analysisModalVisible: boolean;
  showAnalysisModal: () => void;
  hideAnalysisModal: () => void;
}

export const useModalState = create<IModalState>()((set) => ({
  sessionConflictVisible: false,
  analysisModalVisible: false,

  showSessionConflictModal: () => {
    set({ sessionConflictVisible: true });
  },

  hideSessionConflictModal: () => {
    set({ sessionConflictVisible: false });
  },

  showAnalysisModal: () => {
    set({ analysisModalVisible: true });
  },

  hideAnalysisModal: () => {
    set({ analysisModalVisible: false });
  },
}));
