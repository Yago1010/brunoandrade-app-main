import * as Haptics from "expo-haptics";
import React, { useState, useEffect, useRef } from "react";
import { Animated, PanResponder } from "react-native";

import * as S from "../styles";

interface IQuizHoursPickerProps {
  value: string;
  onSelect: (value: string) => void;
  onAutoNavigate?: () => void;
}

const MAX_HOURS = 7 * 24;
const THUMB_SIZE = 24;

export const QuizHoursPicker: React.FC<IQuizHoursPickerProps> = ({
  value,
  onSelect,
}) => {
  const initialHours = value && !isNaN(parseInt(value)) ? parseInt(value) : 0;
  const [selectedHours, setSelectedHours] = useState(initialHours);
  const sliderWidth = useRef(0);
  const pan = useRef(new Animated.ValueXY()).current;
  const isDragging = useRef(false);
  const lastExternalValue = useRef(value);
  const startX = useRef(0);
  const currentPanX = useRef(0);
  const hasInitialized = useRef(false);

  const getMaxX = () => Math.max(0, sliderWidth.current - THUMB_SIZE);

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      if (!value || value === "" || isNaN(parseInt(value))) {
        setSelectedHours(0);
        onSelect("0");
        lastExternalValue.current = "0";
      }
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (value !== lastExternalValue.current && !isDragging.current) {
      lastExternalValue.current = value;
      const hours = value && !isNaN(parseInt(value)) ? parseInt(value) : 0;
      if (hours !== selectedHours) {
        setSelectedHours(hours);
        if (sliderWidth.current > 0) {
          const maxX = getMaxX();
          const newX = (hours / MAX_HOURS) * maxX;
          pan.setValue({ x: newX, y: 0 });
          currentPanX.current = newX;
        }
      }
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, selectedHours]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        isDragging.current = true;
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        startX.current = currentPanX.current;
        pan.setOffset({
          x: currentPanX.current,
          y: 0,
        });
        pan.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: (evt, gestureState) => {
        if (!isDragging.current) return;
        const maxX = getMaxX();
        const newX = Math.max(
          0,
          Math.min(startX.current + gestureState.dx, maxX)
        );
        pan.setValue({ x: newX - startX.current, y: 0 });
        currentPanX.current = newX;

        const hours = Math.round((newX / maxX) * MAX_HOURS);
        const clampedHours = Math.max(0, Math.min(hours, MAX_HOURS));
        if (clampedHours !== selectedHours) {
          setSelectedHours(clampedHours);
        }
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (!isDragging.current) return;

        const maxX = getMaxX();
        const finalX = Math.max(
          0,
          Math.min(startX.current + gestureState.dx, maxX)
        );

        pan.flattenOffset();
        pan.setValue({ x: finalX, y: 0 });
        currentPanX.current = finalX;

        const hours = Math.round((finalX / maxX) * MAX_HOURS);
        const clampedHours = Math.max(0, Math.min(hours, MAX_HOURS));

        setSelectedHours(clampedHours);
        onSelect(clampedHours.toString());
        lastExternalValue.current = clampedHours.toString();

        isDragging.current = false;
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      },
    })
  ).current;

  const handleLayout = (event: {
    nativeEvent: { layout: { width: number } };
  }) => {
    const { width } = event.nativeEvent.layout;
    sliderWidth.current = width;
    if (!isDragging.current && width > 0) {
      const maxX = getMaxX();
      const initialX = (selectedHours / MAX_HOURS) * maxX;
      pan.setValue({ x: initialX, y: 0 });
      currentPanX.current = initialX;
    }
  };

  const animatedTrackWidth = pan.x.interpolate({
    inputRange: [0, sliderWidth.current || 1],
    outputRange: [0, sliderWidth.current || 1],
    extrapolate: "clamp",
  });

  return (
    <S.HoursPickerContainer>
      <S.HoursDisplayContainer>
        <S.HoursValue>{selectedHours ?? 0}</S.HoursValue>
        <S.HoursUnit>Horas por semana</S.HoursUnit>
      </S.HoursDisplayContainer>

      <S.SliderContainer onLayout={handleLayout} {...panResponder.panHandlers}>
        <S.SliderTrack>
          <Animated.View
            style={{
              width: animatedTrackWidth,
              height: "100%",
              backgroundColor: "#007AFF",
              borderRadius: 4,
            }}
          />
        </S.SliderTrack>
        <Animated.View
          style={{
            position: "absolute",
            left: pan.x.interpolate({
              inputRange: [0, getMaxX() || 1],
              outputRange: [0, getMaxX() || 1],
              extrapolate: "clamp",
            }),
            width: 24,
            height: 24,
            borderRadius: 12,
            backgroundColor: "#FFFFFF",
            borderWidth: 2,
            borderColor: "#007AFF",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        />
      </S.SliderContainer>
    </S.HoursPickerContainer>
  );
};
