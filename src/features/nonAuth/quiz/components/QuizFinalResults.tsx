import React, { useMemo } from "react";
import { SvgXml } from "react-native-svg";
import Svg, { Circle } from "react-native-svg";

import { useI18n } from "../../../../shared/i18n";
import { useQuizState } from "../store/quizState";
import * as SS from "../styles/QuizScreen";

const SUIT_SVG = `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_13_1734)" filter="url(#filter0_i_13_1734)">
<path d="M23.5352 14.6484H26.4648V17.5781H23.5352V14.6484Z" fill="white"/>
<path d="M23.5352 20.5078H26.4648V23.4375H23.5352V20.5078Z" fill="white"/>
<path d="M23.5352 26.3672H26.4648V29.2969H23.5352V26.3672Z" fill="white"/>
<path d="M33.6606 7.32422C33.6606 2.73262 31.5054 0.726855 31.1512 0L25 5.3791L18.8488 0C18.4637 0.790527 16.3394 2.67812 16.3394 7.32422C16.3394 11.9158 18.4946 13.9214 18.8488 14.6484L25 9.26934L31.1512 14.6484C31.5363 13.8579 33.6606 11.9701 33.6606 7.32422Z" fill="white"/>
<path d="M0 11.7188L25 50L14.3255 11.7188H0Z" fill="white"/>
<path d="M25 50L50 11.7188H35.6745L25 50Z" fill="white"/>
</g>
<defs>
<filter id="filter0_i_13_1734" x="0" y="-4" width="50" height="54" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_13_1734"/>
</filter>
<clipPath id="clip0_13_1734">
<rect width="50" height="50" fill="white"/>
</clipPath>
</defs>
</svg>`;

export const QuizFinalResults: React.FC = () => {
  const { t } = useI18n();
  const { data } = useQuizState();

  const challengeDuration = data.challengeDuration || "21";

  const getPotentialPercentage = (key: string): number => {
    const value =
      data[
        `potential${key.charAt(0).toUpperCase() + key.slice(1)}` as keyof typeof data
      ];
    if (typeof value === "string" && value !== "") {
      return parseInt(value, 10);
    }
    const fallbacks: Record<string, number> = {
      Energy: 88,
      Focus: 76,
      Anxiety: 18,
      Insecurity: 11,
      Strength: 78,
      Discipline: 98,
    };
    return fallbacks[key] || 0;
  };

  const metrics = useMemo(() => {
    const potentialEnergy = getPotentialPercentage("Energy");
    const potentialFocus = getPotentialPercentage("Focus");
    const potentialAnxiety = getPotentialPercentage("Anxiety");
    const potentialInsecurity = getPotentialPercentage("Insecurity");
    const potentialStrength = getPotentialPercentage("Strength");
    const potentialDiscipline = getPotentialPercentage("Discipline");

    const reduceRedMetric = (value: number): number => {
      const reduction = Math.floor(Math.random() * 6) + 3;
      return Math.max(0, value - reduction);
    };

    const adjustBlueMetric = (value: number): number => {
      const increase = Math.floor(Math.random() * 3);
      return Math.min(100, value + increase);
    };

    return [
      {
        id: "energy",
        textKey: "quiz.steps.finalResults.energy",
        percentage: adjustBlueMetric(potentialEnergy),
        color: "#4a9eff",
      },
      {
        id: "focus",
        textKey: "quiz.steps.finalResults.focus",
        percentage: adjustBlueMetric(potentialFocus),
        color: "#4a9eff",
      },
      {
        id: "anxiety",
        textKey: "quiz.steps.finalResults.anxiety",
        percentage: reduceRedMetric(potentialAnxiety),
        color: "#ff4a4a",
      },
      {
        id: "insecurity",
        textKey: "quiz.steps.finalResults.insecurity",
        percentage: reduceRedMetric(potentialInsecurity),
        color: "#ff4a4a",
      },
      {
        id: "strength",
        textKey: "quiz.steps.finalResults.strength",
        percentage: adjustBlueMetric(potentialStrength),
        color: "#4a9eff",
      },
      {
        id: "discipline",
        textKey: "quiz.steps.finalResults.discipline",
        percentage: adjustBlueMetric(potentialDiscipline),
        color: "#4a9eff",
      },
    ];
  }, [data]);

  return (
    <SS.AnalysisContainer>
      <SS.AnalysisHeader>
        <SS.AnalysisHeaderText>
          {t("quiz.steps.analysis.header")}
        </SS.AnalysisHeaderText>
      </SS.AnalysisHeader>

      <SS.AnalysisContent>
        <SS.SuitIconContainer>
          <SvgXml xml={SUIT_SVG} width={50} height={50} />
        </SS.SuitIconContainer>

        <SS.CurrentEvaluationTitle>
          {t("quiz.steps.finalResults.title", { days: challengeDuration })}
        </SS.CurrentEvaluationTitle>

        <SS.CurrentEvaluationSubtitle>
          {t("quiz.steps.finalResults.subtitle")}
        </SS.CurrentEvaluationSubtitle>

        <SS.CurrentEvaluationMetricsContainer>
          {metrics.map((metric) => {
            const size = 36;
            const strokeWidth = 4;
            const radius = (size - strokeWidth) / 2;
            const circumference = 2 * Math.PI * radius;
            const offset =
              circumference - (metric.percentage / 100) * circumference;

            return (
              <SS.CurrentEvaluationMetricCard key={metric.id}>
                <SS.CurrentEvaluationMetricTitle>
                  {t(metric.textKey)}
                </SS.CurrentEvaluationMetricTitle>
                <SS.CurrentEvaluationCircleContainer>
                  <Svg width={size} height={size}>
                    <Circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      stroke="#ffffff"
                      strokeWidth={strokeWidth}
                      fill="none"
                    />
                    <Circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      stroke={metric.color}
                      strokeWidth={strokeWidth}
                      fill="none"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      strokeLinecap="round"
                      transform={`rotate(-90 ${size / 2} ${size / 2})`}
                    />
                  </Svg>
                </SS.CurrentEvaluationCircleContainer>
                <SS.CurrentEvaluationPercentage>
                  {metric.percentage}%
                </SS.CurrentEvaluationPercentage>
              </SS.CurrentEvaluationMetricCard>
            );
          })}
        </SS.CurrentEvaluationMetricsContainer>
      </SS.AnalysisContent>
    </SS.AnalysisContainer>
  );
};
