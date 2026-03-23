import type { IProfileActionType } from "./profile";

export interface IProfileScreenProps {}

export interface IConfirmModalProps {
  isVisible: boolean;
  actionType: IProfileActionType;
  onConfirm: () => void;
  onCancel: () => void;
}

export interface IProfileButtonProps {
  title: string;
  onPress?: () => void;
  isActionButton?: boolean;
}
