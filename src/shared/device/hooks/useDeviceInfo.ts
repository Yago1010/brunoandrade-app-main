import * as Device from "expo-device";
import { useEffect, useState } from "react";

import type { IDeviceInfo } from "../types/device";

export const useDeviceInfo = () => {
  const [deviceInfo, setDeviceInfo] = useState<IDeviceInfo>({
    deviceName: null,
    deviceType: null,
    brand: null,
    modelName: null,
    osName: null,
    osVersion: null,
  });

  useEffect(() => {
    const getDeviceInfo = async () => {
      setDeviceInfo({
        deviceName: Device.deviceName,
        deviceType: Device.deviceType,
        brand: Device.brand,
        modelName: Device.modelName,
        osName: Device.osName,
        osVersion: Device.osVersion,
      });
    };

    getDeviceInfo();
  }, []);

  return deviceInfo;
};
