import { useCallback } from "react";

import { storage, storageKeys } from "../../../app/config/mmkv";
import type { AppSettings, AppStats, User } from "../types/storage";

export const useStorage = () => {
  const getUsers = useCallback((): User[] => {
    const usersData = storage.getString(storageKeys.USERS);
    return usersData ? JSON.parse(usersData) : [];
  }, []);

  const addUser = useCallback(
    (user: User): void => {
      const users = getUsers();
      users.push(user);
      storage.set(storageKeys.USERS, JSON.stringify(users));
    },
    [getUsers]
  );

  const updateUser = useCallback(
    (userId: string, updatedUser: Partial<User>): void => {
      const users = getUsers();
      const userIndex = users.findIndex((u) => u.id === userId);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updatedUser };
        storage.set(storageKeys.USERS, JSON.stringify(users));
      }
    },
    [getUsers]
  );

  const deleteUser = useCallback(
    (userId: string): void => {
      const users = getUsers();
      const filteredUsers = users.filter((u) => u.id !== userId);
      storage.set(storageKeys.USERS, JSON.stringify(filteredUsers));
    },
    [getUsers]
  );

  const getSettings = useCallback((): AppSettings => {
    const settingsData = storage.getString(storageKeys.SETTINGS);
    return settingsData ? JSON.parse(settingsData) : { lastAccess: "" };
  }, []);

  const setSettings = useCallback((settings: AppSettings): void => {
    storage.set(storageKeys.SETTINGS, JSON.stringify(settings));
  }, []);

  const updateLastAccess = useCallback((): void => {
    const settings = getSettings();
    settings.lastAccess = new Date().toISOString();
    setSettings(settings);
  }, [getSettings, setSettings]);

  const getStats = useCallback((): AppStats => {
    const statsData = storage.getString(storageKeys.STATS);
    return statsData ? JSON.parse(statsData) : { totalUsers: 0 };
  }, []);

  const setStats = useCallback((stats: AppStats): void => {
    storage.set(storageKeys.STATS, JSON.stringify(stats));
  }, []);

  const clearAll = useCallback((): void => {
    storage.clearAll();
  }, []);

  const getItem = useCallback(
    (key: string): unknown => {
      if (key === "user") {
        const users = getUsers();
        return users[0] || null;
      }
      return null;
    },
    [getUsers]
  );

  return {
    getUsers,
    addUser,
    updateUser,
    deleteUser,
    getSettings,
    setSettings,
    updateLastAccess,
    getStats,
    setStats,
    clearAll,
    getItem,
  };
};
