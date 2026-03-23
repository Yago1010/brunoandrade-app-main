import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import * as ImagePicker from "expo-image-picker";

import { storage } from "../../app/config/firebase";
import { firestoreService } from "./firestoreService";

const PROFILE_PHOTOS_PATH = "user-profiles/photos";

export const userPhotoService = {
  async requestMediaLibraryPermissions(): Promise<boolean> {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      return status === "granted";
    } catch (error) {
      console.error(
        "❌ [UserPhotoService] Request permissions error:",
        error
      );
      return false;
    }
  },

  async pickImage(): Promise<string | null> {
    try {
      const hasPermission = await this.requestMediaLibraryPermissions();
      if (!hasPermission) {
        throw new Error("Media library permission denied");
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        return result.assets[0].uri;
      }

      return null;
    } catch (error) {
      console.error("❌ [UserPhotoService] Pick image error:", error);
      throw error;
    }
  },

  async uploadProfilePhoto(
    userId: string,
    imageUri: string
  ): Promise<string> {
    try {
      const response = await fetch(imageUri);
      const blob = await response.blob();

      const timestamp = Date.now();
      const filename = `${userId}_${timestamp}.jpg`;
      const storageRef = ref(storage, `${PROFILE_PHOTOS_PATH}/${filename}`);

      await uploadBytes(storageRef, blob);

      const downloadURL = await getDownloadURL(storageRef);

      await firestoreService.updateUserProfile(userId, {
        photoURL: downloadURL,
      });

      return downloadURL;
    } catch (error) {
      console.error("❌ [UserPhotoService] Upload photo error:", error);
      throw error;
    }
  },

  async deleteProfilePhoto(userId: string, photoURL: string): Promise<void> {
    try {
      const urlParts = photoURL.split("/");
      const filename = urlParts[urlParts.length - 1].split("?")[0];
      const storageRef = ref(storage, `${PROFILE_PHOTOS_PATH}/${filename}`);

      await deleteObject(storageRef);

      await firestoreService.updateUserProfile(userId, {
        photoURL: null,
      });
    } catch (error) {
      console.error("❌ [UserPhotoService] Delete photo error:", error);
      throw error;
    }
  },
};

