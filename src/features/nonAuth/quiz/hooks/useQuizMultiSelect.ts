import { useCallback } from "react";

interface IUseQuizMultiSelectProps {
  selectedValues: string[];
  onSelect: (values: string[]) => void;
}

export const useQuizMultiSelect = ({
  selectedValues,
  onSelect,
}: IUseQuizMultiSelectProps) => {
  const toggleOption = useCallback(
    (key: string) => {
      const safeSelectedValues = selectedValues || [];

      if (safeSelectedValues.includes(key)) {
        onSelect(safeSelectedValues.filter((value: string) => value !== key));
      } else {
        onSelect([...safeSelectedValues, key]);
      }
    },
    [selectedValues, onSelect]
  );

  return {
    toggleOption,
  };
};
