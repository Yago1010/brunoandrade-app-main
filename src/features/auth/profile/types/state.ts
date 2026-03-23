import type { TabType } from "../../../../shared/tabBar/types";

import type { IProfileActionType } from "./profile";

export interface IProfileState {
  activeTab: TabType;
}

export interface IProfileActionState {
  confirmModalVisible: boolean;
  confirmModalType: IProfileActionType;
}
