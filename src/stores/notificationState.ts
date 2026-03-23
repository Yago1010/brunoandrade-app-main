import { create } from "zustand";
import { persist } from "zustand/middleware";

import { zustandMMKVAdapter } from "../app/config/mmkv";

interface INotificationState {
  notificationToken: string | null;
  permissionStatus: "granted" | "denied" | "undetermined";
  setNotificationToken: (token: string | null) => void;
  setPermissionStatus: (status: "granted" | "denied" | "undetermined") => void;
}

export const useNotificationState = create<INotificationState>()(
  persist(
    (set) => ({
      notificationToken: null,
      permissionStatus: "undetermined",
      setNotificationToken: (token: string | null) => {
        set({ notificationToken: token });
      },
      setPermissionStatus: (status: "granted" | "denied" | "undetermined") => {
        set({ permissionStatus: status });
      },
    }),
    {
      name: "notification-state",
      storage: zustandMMKVAdapter,
    }
  )
);
