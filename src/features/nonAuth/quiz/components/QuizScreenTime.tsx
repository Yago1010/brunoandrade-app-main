import React, { useEffect } from "react";
import { ActivityIndicator } from "react-native";

import { useScreenTimePermissions } from "../../../../shared/hooks/useScreenTimePermissions";
import * as S from "../styles/QuizComponents";

interface IQuizScreenTimeProps {
  title: string;
  subtitle?: string;
  icon?: string;
  onPermissionGranted: () => void;
}

const getIcon = (iconName?: string) => {
  switch (iconName) {
    case "lock":
      return "🔐";
    default:
      return "🔐";
  }
};

export const QuizScreenTime: React.FC<IQuizScreenTimeProps> = ({
  title,
  subtitle,
  icon,
  onPermissionGranted,
}) => {
  const {
    isLoading,
    hasPermission,
    permissionStatus,
    isDenied,
    isUnavailable,
    requestPermission,
    isAvailable,
  } = useScreenTimePermissions();

  useEffect(() => {
    if (hasPermission) {
      setTimeout(() => {
        onPermissionGranted();
      }, 1500);
    }
  }, [hasPermission, onPermissionGranted]);

  const handleRequestPermission = async () => {
    try {
      await requestPermission();
    } catch (error) {
      //Silently fail
    }
  };

  if (!isAvailable) {
    return (
      <S.InfoContainer>
        <S.InfoIcon>⚠️</S.InfoIcon>
        <S.InfoTitle>Screen Time Module Not Configured</S.InfoTitle>
        <S.InfoSubtitle>
          The Screen Time native module needs to be configured in Xcode.
          {"\n\n"}
          Please follow these steps:
          {"\n"}
          1. Open the project in Xcode
          {"\n"}
          2. Add ScreenTimeManager.swift and .m files
          {"\n"}
          3. Enable Family Controls capability
          {"\n\n"}
          See SCREEN_TIME_SETUP.md for detailed instructions.
          {"\n\n"}
          For now, tap Continue to skip this step.
        </S.InfoSubtitle>
        <S.PermissionButtonContainer>
          <S.PermissionButton onPress={onPermissionGranted}>
            <S.PermissionButtonText>Continue Anyway</S.PermissionButtonText>
          </S.PermissionButton>
        </S.PermissionButtonContainer>
      </S.InfoContainer>
    );
  }

  if (isUnavailable) {
    return (
      <S.InfoContainer>
        {icon && <S.InfoIcon>{getIcon(icon)}</S.InfoIcon>}
        <S.InfoTitle>{title}</S.InfoTitle>
        <S.InfoSubtitle>
          Screen Time permissions are only available on iOS. Continuing...
        </S.InfoSubtitle>
      </S.InfoContainer>
    );
  }

  if (hasPermission) {
    return (
      <S.InfoContainer>
        <S.InfoIcon>✅</S.InfoIcon>
        <S.InfoTitle>Screen Time Connected!</S.InfoTitle>
        <S.InfoSubtitle>
          Your Screen Time data is now accessible. Continuing...
        </S.InfoSubtitle>
      </S.InfoContainer>
    );
  }

  if (isLoading) {
    return (
      <S.InfoContainer>
        {icon && <S.InfoIcon>{getIcon(icon)}</S.InfoIcon>}
        <S.InfoTitle>{title}</S.InfoTitle>
        {subtitle && <S.InfoSubtitle>{subtitle}</S.InfoSubtitle>}
        <S.PermissionButtonContainer>
          <ActivityIndicator size="large" color="#4a9eff" />
          <S.PermissionStatusText>
            Requesting permission...
          </S.PermissionStatusText>
        </S.PermissionButtonContainer>
      </S.InfoContainer>
    );
  }

  if (isDenied) {
    return (
      <S.InfoContainer>
        <S.InfoIcon>❌</S.InfoIcon>
        <S.InfoTitle>Permission Denied</S.InfoTitle>
        <S.InfoSubtitle>
          To continue, please grant Screen Time permission in Settings:
          {"\n\n"}
          1. Open Settings
          {"\n"}
          2. Go to Screen Time
          {"\n"}
          3. Enable for Get Out
          {"\n\n"}
          Then tap the button below to check again.
        </S.InfoSubtitle>
        <S.PermissionButtonContainer>
          <S.PermissionButton onPress={handleRequestPermission}>
            <S.PermissionButtonText>Check Again</S.PermissionButtonText>
          </S.PermissionButton>
        </S.PermissionButtonContainer>
      </S.InfoContainer>
    );
  }

  if (hasPermission) {
    return (
      <S.InfoContainer>
        <S.InfoIcon>✅</S.InfoIcon>
        <S.InfoTitle>Permissão Concedida!</S.InfoTitle>
        <S.InfoSubtitle>
          Acesso ao Screen Time foi permitido com sucesso.
        </S.InfoSubtitle>
        <S.PermissionButtonContainer>
          <S.PermissionButton onPress={onPermissionGranted}>
            <S.PermissionButtonText>Continuar</S.PermissionButtonText>
          </S.PermissionButton>
        </S.PermissionButtonContainer>
      </S.InfoContainer>
    );
  }

  return (
    <S.InfoContainer>
      {icon && <S.InfoIcon>{getIcon(icon)}</S.InfoIcon>}
      <S.InfoTitle>{title}</S.InfoTitle>
      {subtitle && <S.InfoSubtitle>{subtitle}</S.InfoSubtitle>}
      <S.PermissionButtonContainer>
        <S.PermissionButton onPress={handleRequestPermission}>
          <S.PermissionButtonText>Conceder Permissão</S.PermissionButtonText>
        </S.PermissionButton>
        <S.PermissionStatusText>
          {permissionStatus === "not_determined"
            ? "Toque para solicitar acesso ao Screen Time"
            : `Status: ${permissionStatus}`}
        </S.PermissionStatusText>
      </S.PermissionButtonContainer>
    </S.InfoContainer>
  );
};
