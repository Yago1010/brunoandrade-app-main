import { useCallback, useEffect, useState } from "react";

import type { IQuizDatePickerState } from "../types";

const MONTHS_ARRAY = Object.freeze([
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
]);

const getDaysInMonth = (month: number): number => {
  const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return daysInMonth[month - 1];
};

const generateDaysArray = (maxDays: number): string[] => {
  const days: string[] = [];
  for (let i = 1; i <= maxDays; i++) {
    days.push(i.toString().padStart(2, "0"));
  }
  return days;
};

export const generateYearsArray = (
  startYear: number,
  endYear: number
): string[] => {
  const years: string[] = [];
  for (let i = startYear; i <= endYear; i++) {
    years.push(i.toString());
  }
  return years;
};

interface IUseQuizDatePickerProps {
  day: string;
  month: string;
  year: string;
  yearsArray: string[];
  onDayChange: (day: string) => void;
  onMonthChange: (month: string) => void;
  onYearChange: (year: string) => void;
}

export const useQuizDatePicker = ({
  day,
  month,
  year,
  yearsArray,
  onDayChange,
  onMonthChange,
  onYearChange,
}: IUseQuizDatePickerProps) => {
  const [state, setState] = useState<IQuizDatePickerState>({
    daysArray: generateDaysArray(31),
  });

  useEffect(() => {
    const maxDays = getDaysInMonth(parseInt(month));
    const newDaysArray = generateDaysArray(maxDays);

    setState((prev: IQuizDatePickerState) => ({
      ...prev,
      daysArray: newDaysArray,
    }));

    if (parseInt(day) > maxDays) {
      onDayChange(maxDays.toString().padStart(2, "0"));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, day]);

  const dayPickerKey = `day-${day}-${month}`;
  const monthPickerKey = `month-${month}`;
  const yearPickerKey = `year-${year}`;

  const handleDayChange = useCallback(
    (selectedDay: string) => {
      onDayChange(selectedDay);
    },
    [onDayChange]
  );

  const handleMonthChange = useCallback(
    (selectedMonth: string) => {
      onMonthChange(selectedMonth);
    },
    [onMonthChange]
  );

  const handleYearChange = useCallback(
    (selectedYear: string) => {
      onYearChange(selectedYear);
    },
    [onYearChange]
  );

  return {
    daysArray: state.daysArray,
    monthsArray: MONTHS_ARRAY,
    yearsArray,
    dayPickerKey,
    monthPickerKey,
    yearPickerKey,
    handleDayChange,
    handleMonthChange,
    handleYearChange,
  };
};
