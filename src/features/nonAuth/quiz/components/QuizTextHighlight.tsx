import React, { useState, useEffect, useRef } from "react";
import { View, Text } from "react-native";
import styled from "styled-components";

const TextContainer = styled(View)`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
  padding-horizontal: 24px;
  z-index: 10;
`;

const ContentContainer = styled(View)`
  align-items: center;
  gap: 24px;
  z-index: 10;
  width: 100%;
`;

const FirstLine = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-size: 30px;
  font-weight: 600;
  line-height: 33px;
  letter-spacing: -0.6px;
  text-align: center;
  z-index: 10;
`;

const OtherLine = styled(Text)`
  color: #ffffff;
  font-family: AvenirNext-DemiBold;
  font-size: 24px;
  font-weight: 600;
  line-height: 26.4px;
  letter-spacing: -0.48px;
  text-align: center;
  z-index: 10;
`;

const HighlightText = styled(Text)`
  color: #0084ff;
`;

const Cursor = styled(Text)`
  color: #ffffff;
  opacity: 1;
`;

interface IQuizTextHighlightProps {
  lines: {
    text: string;
    highlights?: string[];
  }[];
}

const renderTextWithHighlights = (
  text: string,
  highlights: string[] = [],
  isFirstLine: boolean,
  maxChars: number = Infinity,
  showCursor: boolean = false
) => {
  let cleanText = text.replace(/\*\*/g, "");

  const displayText = cleanText.substring(0, maxChars);
  const isTyping = maxChars < cleanText.length;

  if (highlights.length === 0) {
    const Component = isFirstLine ? FirstLine : OtherLine;
    return (
      <Component>
        {displayText}
        {showCursor && isTyping && <Cursor>|</Cursor>}
      </Component>
    );
  }

  const parts: (string | JSX.Element)[] = [];
  let lastIndex = 0;
  let keyCounter = 0;

  highlights.forEach((highlight) => {
    const index = displayText.indexOf(highlight, lastIndex);
    if (index !== -1) {
      if (index > lastIndex) {
        parts.push(displayText.substring(lastIndex, index));
      }
      const highlightEnd = index + highlight.length;
      if (highlightEnd <= maxChars) {
        parts.push(
          <HighlightText key={`highlight-${keyCounter++}`}>
            {highlight}
          </HighlightText>
        );
        lastIndex = highlightEnd;
      } else {
        const visiblePart = displayText.substring(index);
        parts.push(
          <HighlightText key={`highlight-${keyCounter++}`}>
            {visiblePart}
          </HighlightText>
        );
        lastIndex = displayText.length;
      }
    }
  });

  if (lastIndex < displayText.length) {
    parts.push(displayText.substring(lastIndex));
  }

  if (showCursor && isTyping) {
    parts.push(<Cursor key="cursor">|</Cursor>);
  }

  const Component = isFirstLine ? FirstLine : OtherLine;
  return <Component>{parts}</Component>;
};

export const QuizTextHighlight: React.FC<IQuizTextHighlightProps> = ({
  lines,
}) => {
  const [displayedChars, setDisplayedChars] = useState<number[]>(
    lines.map(() => 0)
  );
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const cursorIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setDisplayedChars(lines.map(() => 0));
    setCurrentLineIndex(0);
    setShowCursor(true);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (cursorIntervalRef.current) {
      clearInterval(cursorIntervalRef.current);
      cursorIntervalRef.current = null;
    }

    cursorIntervalRef.current = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    const typingSpeed = 60;
    const delayBetweenLines = 300;

    const typeLine = (lineIndex: number) => {
      if (lineIndex >= lines.length) {
        return;
      }

      const currentLine = lines[lineIndex];
      const cleanText = currentLine.text.replace(/\*\*/g, "");
      const maxChars = cleanText.length;
      let currentChars = 0;

      intervalRef.current = setInterval(() => {
        currentChars += 1;

        setDisplayedChars((prev) => {
          const newChars = [...prev];
          newChars[lineIndex] = currentChars;
          return newChars;
        });

        if (currentChars >= maxChars) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }

          if (lineIndex < lines.length - 1) {
            timeoutRef.current = setTimeout(() => {
              setCurrentLineIndex(lineIndex + 1);
            }, delayBetweenLines);
          }
        }
      }, typingSpeed);
    };

    typeLine(0);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (cursorIntervalRef.current) {
        clearInterval(cursorIntervalRef.current);
      }
    };
  }, [lines]);

  useEffect(() => {
    if (currentLineIndex > 0 && currentLineIndex < lines.length) {
      const typingSpeed = 60;
      const delayBetweenLines = 300;

      const currentLine = lines[currentLineIndex];
      const cleanText = currentLine.text.replace(/\*\*/g, "");
      const maxChars = cleanText.length;
      let currentChars = 0;

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      intervalRef.current = setInterval(() => {
        currentChars += 1;

        setDisplayedChars((prev) => {
          const newChars = [...prev];
          newChars[currentLineIndex] = currentChars;
          return newChars;
        });

        if (currentChars >= maxChars) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }

          if (currentLineIndex < lines.length - 1) {
            timeoutRef.current = setTimeout(() => {
              setCurrentLineIndex(currentLineIndex + 1);
            }, delayBetweenLines);
          }
        }
      }, typingSpeed);
    }
  }, [currentLineIndex, lines]);

  return (
    <TextContainer>
      <ContentContainer>
        {lines.map((line, index) => {
          if (index > currentLineIndex) {
            return null;
          }

          const isCurrentLine = index === currentLineIndex;
          const currentLine = lines[index];
          const cleanText = currentLine.text.replace(/\*\*/g, "");
          const isTyping = (displayedChars[index] || 0) < cleanText.length;

          return (
            <View key={index}>
              {renderTextWithHighlights(
                line.text,
                line.highlights,
                index === 0,
                displayedChars[index] || 0,
                isCurrentLine && isTyping && showCursor
              )}
            </View>
          );
        })}
      </ContentContainer>
    </TextContainer>
  );
};
