import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * Custom persistence implementation for Firebase Auth in React Native
 * This is needed because Firebase v12+ doesn't have built-in React Native persistence
 * 
 * Firebase Auth expects a class constructor that it can instantiate
 */
class ReactNativeAsyncStoragePersistence {
  static type = "LOCAL";

  constructor() {
    // Empty constructor - Firebase will instantiate this class
  }

  async _isAvailable(): Promise<boolean> {
    try {
      await AsyncStorage.setItem("firebase:test", "test");
      await AsyncStorage.removeItem("firebase:test");
      return true;
    } catch {
      return false;
    }
  }

  async _set(key: string, value: any): Promise<void> {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  }

  async _get<T = any>(key: string): Promise<T | null> {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  }

  async _remove(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  }

  _addListener(_key: string, _listener: () => void): void {
    // Listeners are not supported in this implementation
  }

  _removeListener(_key: string, _listener: () => void): void {
    // Listeners are not supported in this implementation
  }
}

// Export the class constructor directly
export { ReactNativeAsyncStoragePersistence };
