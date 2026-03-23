import type { ReactNode } from "react";

export interface IBaseModalProps {
  isVisible: boolean;
  onClose?: () => void;
  children: ReactNode;
  showGradient?: boolean;
  maxWidth?: number;
  padding?: "sm" | "md" | "lg" | "xl";
  closeOnOverlay?: boolean;
}

export interface IModalHeaderProps {
  title: string;
  onClose?: () => void;
  showCloseButton?: boolean;
}

export interface IModalFooterProps {
  children: ReactNode;
  alignment?: "center" | "space-between" | "flex-end";
}

export interface IModalButtonProps {
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger";
  children: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
}
