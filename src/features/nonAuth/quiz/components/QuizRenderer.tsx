import React from "react";

import type { IQuizStep } from "../types";
import type { VoiceInputMode } from "../types/voice";

import { QuizAgePicker } from "./QuizAgePicker";
import { QuizInput } from "./QuizInput";
import { QuizMultiSelect } from "./QuizMultiSelect";
import { QuizNameInput } from "./QuizNameInput";
import { QuizScreenTime } from "./QuizScreenTime";
import { QuizScreenPermissionImage } from "./QuizScreenPermissionImage";
import { QuizScientificResearch } from "./QuizScientificResearch";
import { QuizNotificationPermission } from "./QuizNotificationPermission";
import { QuizAnalysis } from "./QuizAnalysis";
import { QuizAudio } from "./QuizAudio";
import { QuizChallengeAcceptance } from "./QuizChallengeAcceptance";
import { QuizChallengeSelect } from "./QuizChallengeSelect";
import { QuizCurrentEvaluation } from "./QuizCurrentEvaluation";
import { QuizEmailInput } from "./QuizEmailInput";
import { QuizFinalResults } from "./QuizFinalResults";
import { QuizHoursPicker } from "./QuizHoursPicker";
import { QuizInfo } from "./QuizInfo";
import { QuizNotificationCard } from "./QuizNotificationCard";
import { QuizPotentialResults } from "./QuizPotentialResults";
import { QuizPrePaywall } from "./QuizPrePaywall";
import { QuizSingleSelect } from "./QuizSingleSelect";
import { QuizSituation } from "./QuizSituation";
import { QuizTestimonial } from "./QuizTestimonial";
import { QuizTextArea } from "./QuizTextArea";
import { QuizTextHighlight } from "./QuizTextHighlight";
import { QuizWallpaperSelect } from "./QuizWallpaperSelect";

interface IQuizRendererProps {
  currentStepData: IQuizStep;
  inputValue: string;
  currentValue: string | string[];
  isValidInput: boolean;
  quizData: Record<string, string | string[]>;
  yearsArray?: string[];
  t: (key: string) => string;
  handleInputChange: (text: string) => void;
  handleSingleSelect: (value: string) => void;
  handleMultiSelect: (values: string[]) => void;
  onContinue?: (value?: string) => void;
  onAutoNavigate?: (value?: string) => void;
  onDismissPaywall?: () => void;
  isRecording?: boolean;
  recordingTime?: number;
  handleAudioToggle?: () => void;
  formatTime?: (ms: number) => string;
  inputMode?: VoiceInputMode;
  characterCount?: number;
  handleToggleMode?: () => void;
  handleTextChange?: (text: string) => void;
  nameForInterpolation?: string;
  getAudioStepSubtitle?: () => string | null;
  handleEmailSkip?: () => void;
  handleDataUpdate?: (value: string | string[], dataKey: string) => void;
}

export const QuizRenderer: React.FC<IQuizRendererProps> = ({
  currentStepData,
  inputValue,
  currentValue,
  isValidInput,
  quizData,
  yearsArray = [],
  t,
  handleInputChange,
  handleSingleSelect,
  handleMultiSelect,
  onAutoNavigate,
  onContinue,
  onDismissPaywall,
  isRecording = false,
  recordingTime = 0,
  handleAudioToggle = () => {},
  formatTime = () => "00:00",
  inputMode,
  characterCount = 0,
  handleToggleMode = () => {},
  handleTextChange = () => {},
  nameForInterpolation,
  getAudioStepSubtitle,
  handleEmailSkip = () => {},
  handleDataUpdate,
}) => {
  if (!currentStepData) {
    return null;
  }

  if (currentStepData.type === "transition") {
    return null;
  }

  if (currentStepData.type === "info") {
    if (currentStepData.id === "prePaywall") {
      return (
        <QuizPrePaywall
          onNavigateToAuth={onAutoNavigate || (() => {})}
          onDismiss={onDismissPaywall}
        />
      );
    }

    if (currentStepData.id === "screenTimePermissionImage") {
      return (
        <QuizScreenPermissionImage
          onPermissionGranted={onAutoNavigate || (() => {})}
        />
      );
    }

    if (currentStepData.id === "scientificResearch") {
      return <QuizScientificResearch />;
    }

    if (currentStepData.id === "notificationPermission") {
      return (
        <QuizNotificationPermission
          onPermissionGranted={onAutoNavigate || (() => {})}
        />
      );
    }

    if (currentStepData.id === "analysis") {
      return <QuizAnalysis onComplete={onAutoNavigate || (() => {})} />;
    }

    if (currentStepData.id === "currentEvaluation") {
      return <QuizCurrentEvaluation />;
    }

    if (currentStepData.id === "potentialResults") {
      return <QuizPotentialResults />;
    }

    if (currentStepData.id === "screenTimePermission") {
      const title = t(currentStepData.title);
      const subtitle = currentStepData.subtitle
        ? t(currentStepData.subtitle)
        : undefined;
      return (
        <QuizScreenTime
          title={title}
          subtitle={subtitle}
          icon={currentStepData.icon}
          onPermissionGranted={onAutoNavigate || (() => {})}
        />
      );
    }

    const title = t(currentStepData.title);
    const subtitle = currentStepData.subtitle
      ? t(currentStepData.subtitle)
      : undefined;
    return (
      <QuizInfo title={title} subtitle={subtitle} icon={currentStepData.icon} />
    );
  }

  if (currentStepData.type === "situation") {
    const title = t(currentStepData.title);
    const subtitle = t(currentStepData.subtitle || "");
    const footer = t("quiz.steps.situation.footer");
    const buttonText = currentStepData.buttonText
      ? t(currentStepData.buttonText)
      : t("common.buttons.next");
    return (
      <QuizSituation
        title={title}
        subtitle={subtitle}
        footer={footer}
        buttonText={buttonText}
        onButtonPress={onAutoNavigate || (() => {})}
      />
    );
  }

  if (currentStepData.type === "challengeSelect") {
    const title = t(currentStepData.title);
    const subtitle = t(currentStepData.subtitle || "");
    const infoText = t("quiz.steps.challengeSelect.infoText");
    const buttonText = currentStepData.buttonText
      ? t(currentStepData.buttonText)
      : t("common.buttons.next");

    const challenges = [
      {
        id: "easy",
        title: t("quiz.steps.challengeSelect.challenges.easy.title"),
        description: t(
          "quiz.steps.challengeSelect.challenges.easy.description"
        ),
        duration: t("quiz.steps.challengeSelect.challenges.easy.duration"),
        difficulty: 1,
      },
      {
        id: "medium",
        title: t("quiz.steps.challengeSelect.challenges.medium.title"),
        description: t(
          "quiz.steps.challengeSelect.challenges.medium.description"
        ),
        duration: t("quiz.steps.challengeSelect.challenges.medium.duration"),
        difficulty: 2,
      },
      {
        id: "hard",
        title: t("quiz.steps.challengeSelect.challenges.hard.title"),
        description: t(
          "quiz.steps.challengeSelect.challenges.hard.description"
        ),
        duration: t("quiz.steps.challengeSelect.challenges.hard.duration"),
        difficulty: 3,
      },
    ];

    const handleChallengeSelect = (challengeId: string) => {
      handleSingleSelect(challengeId);
      const selectedChallenge = challenges.find((c) => c.id === challengeId);
      if (selectedChallenge) {
        const durationMatch = selectedChallenge.duration.match(/\d+/);
        if (durationMatch) {
          handleDataUpdate?.(durationMatch[0], "challengeDuration");
        }
      }
    };

    return (
      <QuizChallengeSelect
        title={title}
        subtitle={subtitle}
        infoText={infoText}
        buttonText={buttonText}
        challenges={challenges}
        selectedChallenge={currentValue as string}
        onChallengeSelect={handleChallengeSelect}
        onButtonPress={onAutoNavigate || (() => {})}
      />
    );
  }

  if (currentStepData.type === "textHighlight") {
    if (currentStepData.id === "challengeCommitment") {
      const lines = [
        {
          text: t("quiz.steps.challengeCommitment.line1.text"),
          highlights: [t("quiz.steps.challengeCommitment.line1.highlight")],
        },
        {
          text: t("quiz.steps.challengeCommitment.line2"),
        },
        {
          text: t("quiz.steps.challengeCommitment.line3"),
        },
        {
          text: t("quiz.steps.challengeCommitment.line4.text"),
          highlights: [t("quiz.steps.challengeCommitment.line4.highlight")],
        },
      ];

      return <QuizTextHighlight lines={lines} />;
    }

    if (currentStepData.id === "transformation") {
      const lines = [
        {
          text: t("quiz.steps.transformation.line1"),
        },
        {
          text: t("quiz.steps.transformation.line2.text"),
          highlights: [t("quiz.steps.transformation.line2.highlight")],
        },
        {
          text: t("quiz.steps.transformation.line3.text"),
          highlights: [t("quiz.steps.transformation.line3.highlight")],
        },
      ];

      return <QuizTextHighlight lines={lines} />;
    }

    if (currentStepData.id === "challengeAcceptance") {
      return <QuizChallengeAcceptance />;
    }
  }

  if (currentStepData.type === "notificationCard") {
    const title = t(currentStepData.title);
    const line1 = t("quiz.steps.notification.line1");
    const line2 = t("quiz.steps.notification.line2");
    const buttonText = currentStepData.buttonText
      ? t(currentStepData.buttonText)
      : t("common.buttons.next");

    return (
      <QuizNotificationCard
        title={title}
        line1={line1}
        line2={line2}
        userName={nameForInterpolation || t("quiz.defaultYou")}
        buttonText={buttonText}
        onButtonPress={onAutoNavigate || (() => {})}
      />
    );
  }

  if (currentStepData.type === "wallpaperSelect") {
    const title = t(currentStepData.title);
    const subtitle = t(currentStepData.subtitle || "");
    const buttonText = currentStepData.buttonText
      ? t(currentStepData.buttonText)
      : t("common.buttons.next");

    return (
      <QuizWallpaperSelect
        title={title}
        subtitle={subtitle}
        buttonText={buttonText}
        selectedWallpaper={parseInt(currentValue as string) || 0}
        onWallpaperSelect={handleSingleSelect}
        onButtonPress={onAutoNavigate || (() => {})}
      />
    );
  }

  if (currentStepData.type === "testimonial") {
    return <QuizTestimonial />;
  }

  if (currentStepData.type === "audio") {
    const title = nameForInterpolation
      ? t(currentStepData.title).replace("{{name}}", nameForInterpolation)
      : t(currentStepData.title);

    const subtitle =
      getAudioStepSubtitle?.() || t("quiz.inputToggle.chooseInputMethod");

    return (
      <QuizAudio
        isRecording={isRecording}
        recordingTime={recordingTime}
        onToggleRecording={handleAudioToggle}
        formatTime={formatTime}
        inputMode={inputMode!}
        currentValue={currentValue as string}
        characterCount={characterCount}
        onToggleMode={handleToggleMode}
        onTextChange={handleTextChange}
        title={title}
        subtitle={subtitle}
      />
    );
  }

  if (currentStepData.type === "singleSelect") {
    const genderForInterpolation =
      currentStepData.id === "mainReason"
        ? (quizData.gender as string | undefined)
        : undefined;

    return (
      <QuizSingleSelect
        options={currentStepData.options || []}
        selectedValue={currentValue as string}
        onSelect={handleSingleSelect}
        onAutoNavigate={onAutoNavigate}
        onContinue={onContinue}
        stepId={currentStepData.id}
        genderForInterpolation={genderForInterpolation}
      />
    );
  }

  if (currentStepData.type === "agePicker") {
    return (
      <QuizAgePicker
        value={currentValue as string}
        onSelect={handleSingleSelect}
        onAutoNavigate={onAutoNavigate}
      />
    );
  }

  if (currentStepData.type === "hoursPicker") {
    return (
      <QuizHoursPicker
        value={currentValue as string}
        onSelect={handleSingleSelect}
        onAutoNavigate={onAutoNavigate}
      />
    );
  }

  if (currentStepData.type === "multiSelect") {
    return (
      <QuizMultiSelect
        options={currentStepData.options || []}
        selectedValues={currentValue as string[]}
        onSelect={handleMultiSelect}
        stepId={currentStepData.id}
      />
    );
  }

  if (currentStepData.type === "textArea") {
    return (
      <QuizTextArea
        value={inputValue}
        placeholder={t(currentStepData.placeholder)}
        onChangeText={handleInputChange}
        isValid={isValidInput}
      />
    );
  }

  if (currentStepData.id === "email") {
    const visualValidation = inputValue.trim() === "" ? true : isValidInput;
    return (
      <QuizEmailInput
        value={inputValue}
        placeholder={t(currentStepData.placeholder)}
        onChangeText={handleInputChange}
        onSkip={handleEmailSkip}
        isValid={visualValidation}
      />
    );
  }

  if (currentStepData.id === "name") {
    return (
      <QuizNameInput
        value={inputValue}
        placeholder={t(currentStepData.placeholder)}
        onChangeText={handleInputChange}
        isValid={isValidInput}
        title={t(currentStepData.title)}
        buttonText={
          currentStepData.buttonText
            ? t(currentStepData.buttonText)
            : t("common.buttons.next")
        }
        onButtonPress={onAutoNavigate || (() => {})}
        disabled={!isValidInput}
      />
    );
  }

  return (
    <QuizInput
      value={inputValue}
      placeholder={t(currentStepData.placeholder)}
      onChangeText={handleInputChange}
      isValid={isValidInput}
    />
  );
};

export type { IQuizRendererProps };
