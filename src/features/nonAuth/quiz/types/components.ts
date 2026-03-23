import type { VoiceInputMode } from "./voice";

export interface IQuizScreenProps {
  onNavigateToAuth: () => void;
}

export interface IQuizInputProps {
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  isValid: boolean;
}

export interface IQuizTextAreaProps {
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  isValid: boolean;
}

export interface IQuizTextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  characterCount: number;
  isValid: boolean;
}

export interface IQuizInputToggleProps {
  currentMode: VoiceInputMode;
  onToggle: () => void;
}

export interface IQuizButtonProps {
  title: string;
  onPress: () => void;
  disabled: boolean;
  loading?: boolean;
  showIcon?: boolean;
}

export interface IQuizDatePickerProps {
  day: string;
  month: string;
  year: string;
  yearsArray: string[];
  onDayChange: (day: string) => void;
  onMonthChange: (month: string) => void;
  onYearChange: (year: string) => void;
}

export interface IRadioOptionProps {
  title: string;
  isSelected: boolean;
  onPress: () => void;
  index?: number;
}

export interface ICheckboxOptionProps {
  title: string;
  isSelected: boolean;
  onPress: () => void;
  index?: number;
}

export interface IQuizSingleSelectProps {
  options: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
  onAutoNavigate?: (value?: string) => void;
  onContinue?: (value?: string) => void;
  stepId: string;
  genderForInterpolation?: string;
}

export interface IQuizMultiSelectProps {
  options: string[];
  selectedValues: string[];
  onSelect: (values: string[]) => void;
  stepId: string;
}

export interface IQuizDatePickerState {
  daysArray: string[];
}

export interface IQuizWallpaperSelectProps {
  title: string;
  subtitle: string;
  buttonText: string;
  onButtonPress: () => void;
  onWallpaperSelect: (index: string) => void;
  selectedWallpaper: number;
}
