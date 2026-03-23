export interface IQuizStep {
  id: string;
  title: string;
  placeholder: string;
  dataKey: keyof IQuizData;
  validation: (value: string | string[] | undefined) => boolean;
  condition?: (data: IQuizData) => boolean;
  dependsOn?: string;
  type?:
    | "input"
    | "agePicker"
    | "hoursPicker"
    | "singleSelect"
    | "multiSelect"
    | "textArea"
    | "transition"
    | "info"
    | "results"
    | "audio"
    | "dynamicTransition"
    | "screenTime"
    | "textInput"
    | "situation"
    | "challengeSelect"
    | "textHighlight"
    | "notificationCard"
    | "wallpaperSelect"
    | "testimonial";
  options?: string[];
  prefix?: string;
  suffix?: string;
  subtitle?: string;
  icon?: string;
  buttonText?: string;
}

export interface IQuizData {
  name: string;
  gender: string;
  lifeDescription: string;
  mainReason: string;
  challengeLevel: string;
  challengeDuration: string;
  wallpaper: string;
  lastTimeProtagonist: string;
  dailyMotivation: string;
  harmfulHabits: string;
  goals: string[];
  weeklyDistractionHours: string;
  age: string;
  occupation: string;
  potentialEnergy?: string;
  potentialFocus?: string;
  potentialAnxiety?: string;
  potentialInsecurity?: string;
  potentialStrength?: string;
  potentialDiscipline?: string;
  [key: string]: string | string[];
}
