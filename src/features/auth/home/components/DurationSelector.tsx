import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface IDurationSelectorProps {
  selectedDuration: number;
  onSelect: (duration: number) => void;
  disabled?: boolean;
}

const DURATION_OPTIONS = [
  { label: "15min", value: 15, type: "custom" as const },
  { label: "25min", value: 25, type: "pomodoro" as const },
  { label: "45min", value: 45, type: "deep_work" as const },
  { label: "60min", value: 60, type: "deep_work" as const },
];

export const DurationSelector: React.FC<IDurationSelectorProps> = ({
  selectedDuration,
  onSelect,
  disabled = false,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Duração do foco</Text>
      <View style={styles.optionsContainer}>
        {DURATION_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.option,
              selectedDuration === option.value && styles.optionSelected,
              disabled && styles.optionDisabled,
            ]}
            onPress={() => !disabled && onSelect(option.value)}
            disabled={disabled}
          >
            <Text
              style={[
                styles.optionText,
                selectedDuration === option.value && styles.optionTextSelected,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#CCCCCC",
    letterSpacing: 1,
    marginBottom: 12,
    textAlign: "center",
  },
  optionsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  option: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: "#2A2A2A",
    borderWidth: 2,
    borderColor: "transparent",
  },
  optionSelected: {
    backgroundColor: "#FFFFFF",
    borderColor: "#FFFFFF",
  },
  optionDisabled: {
    opacity: 0.5,
  },
  optionText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  optionTextSelected: {
    color: "#000000",
  },
});

