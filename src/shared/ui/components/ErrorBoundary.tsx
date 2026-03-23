import React, { Component } from "react";
import { useTranslation } from "react-i18next";

import * as S from "../styles/errorBoundary";
import type {
  IErrorBoundaryProps,
  IErrorBoundaryState,
} from "../types/components";

const ErrorFallback: React.FC<{
  error?: Error;
  resetError: () => void;
}> = ({ resetError }) => {
  const { t } = useTranslation();

  return (
    <S.ErrorContainer>
      <S.ErrorTitle>{t("common.errors.genericError")}</S.ErrorTitle>
      <S.ErrorMessage>{t("common.errors.unexpectedError")}</S.ErrorMessage>
      <S.RetryButton onPress={resetError}>
        <S.RetryButtonText>{t("common.buttons.retry")}</S.RetryButtonText>
      </S.RetryButton>
    </S.ErrorContainer>
  );
};

export class ErrorBoundary extends Component<
  IErrorBoundaryProps,
  IErrorBoundaryState
> {
  constructor(props: IErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): IErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(_error: Error, _errorInfo: React.ErrorInfo) {}

  resetError = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return (
          <FallbackComponent
            error={this.state.error}
            resetError={this.resetError}
          />
        );
      }

      return (
        <ErrorFallback error={this.state.error} resetError={this.resetError} />
      );
    }

    return this.props.children;
  }
}
