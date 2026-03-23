import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

import { NonAuthHeader } from "../../../../shared/nonAuthHeader";
import { QuizButton } from "../components/QuizButton";
import { QuizRenderer } from "../components/QuizRenderer";
import { TransitionIcon } from "../components/TransitionIcon";
import { TransitionText } from "../components/TransitionText";
import { useQuiz, useQuizPermissions, useQuizFirebaseSync } from "../hooks";
import * as S from "../styles";
import type { IQuizScreenProps } from "../types";
import { VoiceInputMode, MAX_TRANSCRIPTION_CHARACTERS } from "../types/voice";

export const QuizScreen: React.FC<IQuizScreenProps> = ({
  onNavigateToAuth,
}) => {
  const {
    t,
    isLoading,
    isNavigating,
    currentStep,
    totalSteps,
    inputValue,
    currentStepData,
    currentValue,
    isValidInput,
    quizData,
    yearsArray,
    isRecording,
    recordingTime,
    formatTime,
    characterCount,
    inputMode,
    getNameForTransition,
    handleBack,
    handleNext,
    handleInputChange,
    handleSingleSelect,
    handleMultiSelect,
    handleAudioToggle,
    handleTextChange,
    handleToggleMode,
    handleEmailSkip,
    handleDataUpdate,
    handleGoToPrePaywall2,
  } = useQuiz();

  useQuizFirebaseSync();

  useQuizPermissions(currentStep);

  const nameForInterpolation = getNameForTransition();

  const getAudioStepSubtitle = () => {
    if (currentStepData.type !== "audio") return null;

    if (inputMode === VoiceInputMode.AUDIO) {
      return t("quiz.limits.audioLimit");
    } else {
      return t("quiz.limits.textLimit", {
        limit: MAX_TRANSCRIPTION_CHARACTERS,
      });
    }
  };

  if (currentStepData.id === "prePaywall") {
    return (
      <QuizRenderer
        currentStepData={currentStepData}
        inputValue={inputValue}
        currentValue={currentValue}
        isValidInput={isValidInput}
        quizData={quizData as Record<string, string | string[]>}
        yearsArray={yearsArray}
        t={t}
        handleInputChange={handleInputChange}
        handleSingleSelect={handleSingleSelect}
        handleMultiSelect={handleMultiSelect}
        onAutoNavigate={(value) => handleNext(onNavigateToAuth, value)}
        onContinue={(value) => handleNext(onNavigateToAuth, value)}
        onDismissPaywall={handleGoToPrePaywall2}
        handleEmailSkip={() => handleEmailSkip(onNavigateToAuth)}
        isRecording={isRecording}
        recordingTime={recordingTime}
        handleAudioToggle={handleAudioToggle}
        formatTime={formatTime}
        inputMode={inputMode}
        characterCount={characterCount}
        handleToggleMode={handleToggleMode}
        handleTextChange={handleTextChange}
        nameForInterpolation={nameForInterpolation}
        getAudioStepSubtitle={getAudioStepSubtitle}
        handleDataUpdate={handleDataUpdate}
      />
    );
  }

  return (
    <S.StyledSafeAreaView>
      <S.BackgroundImageContainer>
        <S.BackgroundImage
          source={
            currentStepData.id === "situation"
              ? require("../../../../../assets/quiz/situation.png")
              : require("../../../../../assets/home/background.png")
          }
          resizeMode="cover"
        />
      </S.BackgroundImageContainer>
      <S.ContentWrapper>
        <S.Container>
          {currentStepData.id !== "analysis" &&
            currentStepData.id !== "currentEvaluation" &&
            currentStepData.id !== "potentialResults" &&
            currentStepData.id !== "challengeAcceptance" &&
            currentStepData.id !== "prePaywall" && (
              <NonAuthHeader
                onBack={handleBack}
                showProgress={true}
                currentStep={currentStep}
                totalSteps={totalSteps}
              />
            )}

          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
          >
            <S.ContentContainer>
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}
                contentContainerStyle={{
                  flexGrow: 1,
                  paddingTop:
                    currentStepData.type === "situation" ||
                    currentStepData.type === "challengeSelect" ||
                    currentStepData.type === "textHighlight" ||
                    currentStepData.type === "notificationCard" ||
                    currentStepData.type === "wallpaperSelect"
                      ? 0
                      : 32,
                  paddingBottom:
                    currentStepData.type === "situation" ||
                    currentStepData.type === "challengeSelect" ||
                    currentStepData.type === "textHighlight" ||
                    currentStepData.type === "notificationCard" ||
                    currentStepData.type === "wallpaperSelect"
                      ? 0
                      : 16,
                }}
              >
                {currentStepData.type === "situation" ||
                currentStepData.type === "challengeSelect" ||
                currentStepData.type === "textHighlight" ||
                currentStepData.type === "notificationCard" ||
                currentStepData.type === "wallpaperSelect" ||
                currentStepData.type === "testimonial" ? (
                  <S.StepContainerSituation>
                    <QuizRenderer
                      currentStepData={currentStepData}
                      inputValue={inputValue}
                      currentValue={currentValue}
                      isValidInput={isValidInput}
                      quizData={quizData as Record<string, string | string[]>}
                      yearsArray={yearsArray}
                      t={t}
                      handleInputChange={handleInputChange}
                      handleSingleSelect={handleSingleSelect}
                      handleMultiSelect={handleMultiSelect}
                      onAutoNavigate={(value) =>
                        handleNext(onNavigateToAuth, value)
                      }
                      onContinue={(value) =>
                        handleNext(onNavigateToAuth, value)
                      }
                      handleEmailSkip={() => handleEmailSkip(onNavigateToAuth)}
                      isRecording={isRecording}
                      recordingTime={recordingTime}
                      handleAudioToggle={handleAudioToggle}
                      formatTime={formatTime}
                      inputMode={inputMode}
                      characterCount={characterCount}
                      handleToggleMode={handleToggleMode}
                      handleTextChange={handleTextChange}
                      nameForInterpolation={nameForInterpolation}
                      getAudioStepSubtitle={getAudioStepSubtitle}
                      handleDataUpdate={handleDataUpdate}
                    />
                  </S.StepContainerSituation>
                ) : (
                  <S.StepContainer>
                    {currentStepData.type === "transition" && (
                      <S.TransitionIconContainer>
                        <TransitionIcon transitionId={currentStepData.id} />
                      </S.TransitionIconContainer>
                    )}

                    {currentStepData.type !== "audio" &&
                      currentStepData.type !== "info" &&
                      currentStepData.type !== "results" &&
                      currentStepData.type !== "agePicker" &&
                      currentStepData.type !== "hoursPicker" &&
                      currentStepData.id !== "name" &&
                      (currentStep < 3 ? (
                        <S.TextContainerInput>
                          {currentStepData.type === "transition" ? (
                            <TransitionText
                              userName={
                                nameForInterpolation || t("quiz.defaultYou")
                              }
                              transitionId={currentStepData.id}
                            />
                          ) : (
                            <>
                              <S.TitleInput>
                                {nameForInterpolation
                                  ? t(currentStepData.title, {
                                      name: nameForInterpolation,
                                    })
                                  : t(currentStepData.title)}
                              </S.TitleInput>
                              {(currentStepData.subtitle ||
                                getAudioStepSubtitle()) && (
                                <S.Subtitle>
                                  {getAudioStepSubtitle() ||
                                    (nameForInterpolation
                                      ? t(currentStepData.subtitle!, {
                                          name: nameForInterpolation,
                                        })
                                      : t(currentStepData.subtitle!))}
                                </S.Subtitle>
                              )}
                            </>
                          )}
                        </S.TextContainerInput>
                      ) : currentStepData.type === "singleSelect" ||
                        currentStepData.type === "multiSelect" ? (
                        <S.TextContainerSingleSelect>
                          <S.TitleSingleSelect>
                            {nameForInterpolation
                              ? t(currentStepData.title, {
                                  name: nameForInterpolation,
                                })
                              : t(currentStepData.title)}
                          </S.TitleSingleSelect>
                          {currentStepData.type === "multiSelect" &&
                            currentStepData.subtitle && (
                              <S.SubtitleMultiSelect>
                                {t(currentStepData.subtitle)}
                              </S.SubtitleMultiSelect>
                            )}
                          {currentStepData.type === "singleSelect" &&
                            (currentStepData.subtitle ||
                              getAudioStepSubtitle()) && (
                              <S.Subtitle>
                                {getAudioStepSubtitle() ||
                                  (nameForInterpolation
                                    ? t(currentStepData.subtitle!, {
                                        name: nameForInterpolation,
                                      })
                                    : t(currentStepData.subtitle!))}
                              </S.Subtitle>
                            )}
                        </S.TextContainerSingleSelect>
                      ) : (
                        <S.TextContainer>
                          {currentStepData.type === "transition" ? (
                            <TransitionText
                              userName={
                                nameForInterpolation || t("quiz.defaultYou")
                              }
                              transitionId={currentStepData.id}
                            />
                          ) : (
                            <>
                              <S.Title>
                                {nameForInterpolation
                                  ? t(currentStepData.title, {
                                      name: nameForInterpolation,
                                    })
                                  : t(currentStepData.title)}
                              </S.Title>
                              {(currentStepData.subtitle ||
                                getAudioStepSubtitle()) && (
                                <S.Subtitle>
                                  {getAudioStepSubtitle() ||
                                    (nameForInterpolation
                                      ? t(currentStepData.subtitle!, {
                                          name: nameForInterpolation,
                                        })
                                      : t(currentStepData.subtitle!))}
                                </S.Subtitle>
                              )}
                            </>
                          )}
                        </S.TextContainer>
                      ))}

                    {currentStep < 3 ? (
                      currentStepData.id === "name" ? (
                        <S.InputContainerName>
                          <QuizRenderer
                            currentStepData={currentStepData}
                            inputValue={inputValue}
                            currentValue={currentValue}
                            isValidInput={isValidInput}
                            quizData={
                              quizData as Record<string, string | string[]>
                            }
                            yearsArray={yearsArray}
                            t={t}
                            handleInputChange={handleInputChange}
                            handleSingleSelect={handleSingleSelect}
                            handleMultiSelect={handleMultiSelect}
                            onAutoNavigate={(value) =>
                              handleNext(onNavigateToAuth, value)
                            }
                            onContinue={(value) =>
                              handleNext(onNavigateToAuth, value)
                            }
                            handleEmailSkip={() =>
                              handleEmailSkip(onNavigateToAuth)
                            }
                            isRecording={isRecording}
                            recordingTime={recordingTime}
                            handleAudioToggle={handleAudioToggle}
                            formatTime={formatTime}
                            inputMode={inputMode}
                            characterCount={characterCount}
                            handleToggleMode={handleToggleMode}
                            handleTextChange={handleTextChange}
                            nameForInterpolation={nameForInterpolation}
                            getAudioStepSubtitle={getAudioStepSubtitle}
                            handleDataUpdate={handleDataUpdate}
                          />
                        </S.InputContainerName>
                      ) : (
                        <S.InputContainerCompact>
                          <QuizRenderer
                            currentStepData={currentStepData}
                            inputValue={inputValue}
                            currentValue={currentValue}
                            isValidInput={isValidInput}
                            quizData={
                              quizData as Record<string, string | string[]>
                            }
                            yearsArray={yearsArray}
                            t={t}
                            handleInputChange={handleInputChange}
                            handleSingleSelect={handleSingleSelect}
                            handleMultiSelect={handleMultiSelect}
                            onAutoNavigate={(value) =>
                              handleNext(onNavigateToAuth, value)
                            }
                            onContinue={(value) =>
                              handleNext(onNavigateToAuth, value)
                            }
                            handleEmailSkip={() =>
                              handleEmailSkip(onNavigateToAuth)
                            }
                            isRecording={isRecording}
                            recordingTime={recordingTime}
                            handleAudioToggle={handleAudioToggle}
                            formatTime={formatTime}
                            inputMode={inputMode}
                            characterCount={characterCount}
                            handleToggleMode={handleToggleMode}
                            handleTextChange={handleTextChange}
                            nameForInterpolation={nameForInterpolation}
                            getAudioStepSubtitle={getAudioStepSubtitle}
                            handleDataUpdate={handleDataUpdate}
                          />
                        </S.InputContainerCompact>
                      )
                    ) : (
                      <S.InputContainer>
                        {(currentStepData.type === "agePicker" ||
                          currentStepData.type === "hoursPicker") && (
                          <S.TextContainer>
                            <S.Title>
                              {nameForInterpolation
                                ? t(currentStepData.title, {
                                    name: nameForInterpolation,
                                  })
                                : t(currentStepData.title)}
                            </S.Title>
                            {currentStepData.subtitle && (
                              <S.SubtitleHoursPicker>
                                {t(currentStepData.subtitle)}
                              </S.SubtitleHoursPicker>
                            )}
                          </S.TextContainer>
                        )}
                        <QuizRenderer
                          currentStepData={currentStepData}
                          inputValue={inputValue}
                          currentValue={currentValue}
                          isValidInput={isValidInput}
                          quizData={
                            quizData as Record<string, string | string[]>
                          }
                          yearsArray={yearsArray}
                          t={t}
                          handleInputChange={handleInputChange}
                          handleSingleSelect={handleSingleSelect}
                          handleMultiSelect={handleMultiSelect}
                          onAutoNavigate={(value) =>
                            handleNext(onNavigateToAuth, value)
                          }
                          onContinue={(value) =>
                            handleNext(onNavigateToAuth, value)
                          }
                          handleEmailSkip={() =>
                            handleEmailSkip(onNavigateToAuth)
                          }
                          isRecording={isRecording}
                          recordingTime={recordingTime}
                          handleAudioToggle={handleAudioToggle}
                          formatTime={formatTime}
                          inputMode={inputMode}
                          characterCount={characterCount}
                          handleToggleMode={handleToggleMode}
                          handleTextChange={handleTextChange}
                          nameForInterpolation={nameForInterpolation}
                          getAudioStepSubtitle={getAudioStepSubtitle}
                          handleDataUpdate={handleDataUpdate}
                        />
                      </S.InputContainer>
                    )}
                  </S.StepContainer>
                )}
              </ScrollView>

              {currentStepData.type !== "singleSelect" &&
                currentStepData.type !== "situation" &&
                currentStepData.type !== "challengeSelect" &&
                currentStepData.type !== "notificationCard" &&
                currentStepData.type !== "wallpaperSelect" &&
                currentStepData.id !== "name" &&
                currentStepData.id !== "analysis" &&
                currentStepData.id !== "prePaywall" && (
                  <S.ButtonContainer>
                    <QuizButton
                      title={
                        currentStepData.buttonText
                          ? t(currentStepData.buttonText)
                          : currentStep === totalSteps - 1
                            ? t("common.buttons.start")
                            : t("common.buttons.next")
                      }
                      onPress={() => handleNext(onNavigateToAuth)}
                      disabled={
                        (!isValidInput || isLoading || isNavigating) &&
                        currentStepData.type !== "transition" &&
                        currentStepData.type !== "info" &&
                        currentStepData.type !== "results"
                      }
                      showIcon={true}
                    />
                  </S.ButtonContainer>
                )}
            </S.ContentContainer>
          </KeyboardAvoidingView>
        </S.Container>
      </S.ContentWrapper>
    </S.StyledSafeAreaView>
  );
};
