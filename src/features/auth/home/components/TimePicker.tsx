import React, { useState, useEffect, useMemo, useRef } from "react";
import { View, Platform, StyleSheet, Animated, Easing } from "react-native";
import { Picker } from "react-native-wheel-pick";

interface ITimePickerProps {
  value: string;
  onSelect: (value: string) => void;
  maxTime?: string;
}

export const TimePicker: React.FC<ITimePickerProps> = ({
  value,
  onSelect,
  maxTime = "06:30",
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(10)).current;

  const parseTime = (timeStr: string): { hours: number; minutes: number } => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    return { hours: hours || 0, minutes: minutes || 0 };
  };

  const formatTime = (hours: number, minutes: number): string => {
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
  };

  const initialTime = parseTime(value || "06:30");
  const maxTimeParsed = parseTime(maxTime);

  const [selectedHours, setSelectedHours] = useState(initialTime.hours);
  const [selectedMinutes, setSelectedMinutes] = useState(initialTime.minutes);

  const hoursArray = useMemo(
    () => Array.from({ length: 7 }, (_, i) => i.toString().padStart(2, "0")),
    []
  );

  const minutesArray = useMemo(() => {
    if (selectedHours === 6) {
      return Array.from({ length: 31 }, (_, i) =>
        i.toString().padStart(2, "0")
      );
    }
    return Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));
  }, [selectedHours]);

  const filteredMinutesArray = useMemo(() => {
    return minutesArray.filter((minute) => {
      const minuteNum = parseInt(minute, 10);
      if (selectedHours === maxTimeParsed.hours) {
        return minuteNum <= maxTimeParsed.minutes;
      }
      return true;
    });
  }, [minutesArray, selectedHours, maxTimeParsed]);

  useEffect(() => {
    const parsed = parseTime(value || "06:30");
    setSelectedHours(parsed.hours);
    setSelectedMinutes(parsed.minutes);
  }, [value]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 550,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 550,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateYAnim]);

  const handleHoursChange = (hoursStr: string) => {
    const hours = parseInt(hoursStr, 10);
    setSelectedHours(hours);
    if (
      hours > maxTimeParsed.hours ||
      (hours === maxTimeParsed.hours && selectedMinutes > maxTimeParsed.minutes)
    ) {
      const newMinutes =
        hours === maxTimeParsed.hours
          ? Math.min(selectedMinutes, maxTimeParsed.minutes)
          : selectedMinutes;
      setSelectedMinutes(newMinutes);
      onSelect(formatTime(hours, newMinutes));
    } else {
      onSelect(formatTime(hours, selectedMinutes));
    }
  };

  const handleMinutesChange = (minutesStr: string) => {
    const minutes = parseInt(minutesStr, 10);
    if (
      selectedHours > maxTimeParsed.hours ||
      (selectedHours === maxTimeParsed.hours && minutes > maxTimeParsed.minutes)
    ) {
      return;
    }
    setSelectedMinutes(minutes);
    onSelect(formatTime(selectedHours, minutes));
  };

  const selectedHoursStr = selectedHours.toString().padStart(2, "0");
  const selectedMinutesStr = selectedMinutes.toString().padStart(2, "0");
  const hoursPickerKey = `hours-${selectedHoursStr}`;
  const minutesPickerKey = `minutes-${selectedMinutesStr}`;

  return (
    <View style={styles.container}>
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: translateYAnim }],
          width: "100%",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <View style={styles.pickerContainer}>
          <Picker
            key={hoursPickerKey}
            style={styles.picker}
            selectedValue={selectedHoursStr}
            pickerData={hoursArray}
            onValueChange={handleHoursChange}
            textColor="#FFFFFF"
            textSize={Platform.OS === "android" ? 50 : undefined}
            selectBackgroundColor="rgba(255, 255, 255, 0.1)"
            isShowSelectBackground={true}
            isShowSelectLine={false}
            itemStyle={
              Platform.OS === "ios"
                ? {
                    fontSize: 32,
                    fontWeight: "700",
                    width: "100%",
                    textAlign: "center",
                  }
                : undefined
            }
          />
        </View>

        <View style={styles.separator}>
          <View style={styles.separatorDot} />
          <View style={styles.separatorDot} />
        </View>

        <View style={styles.pickerContainer}>
          <Picker
            key={minutesPickerKey}
            style={styles.picker}
            selectedValue={selectedMinutesStr}
            pickerData={filteredMinutesArray}
            onValueChange={handleMinutesChange}
            textColor="#FFFFFF"
            textSize={Platform.OS === "android" ? 50 : undefined}
            selectBackgroundColor="rgba(255, 255, 255, 0.1)"
            isShowSelectBackground={true}
            isShowSelectLine={false}
            itemStyle={
              Platform.OS === "ios"
                ? {
                    fontSize: 32,
                    fontWeight: "700",
                    width: "100%",
                    textAlign: "center",
                  }
                : undefined
            }
          />
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    width: "100%",
  },
  pickerContainer: {
    backgroundColor: "transparent",
    width: 140,
    height: 240,
  },
  picker: {
    backgroundColor: "transparent",
    width: 140,
    height: 240,
  },
  separator: {
    marginHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    height: 240,
    marginTop: -20,
  },
  separatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
    marginVertical: 4,
  },
});
