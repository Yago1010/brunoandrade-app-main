export enum VoiceRecordingState {
  IDLE = "idle",
  RECORDING = "recording",
}

export enum VoiceInputMode {
  AUDIO = "audio",
  TEXT = "text",
}

export interface IVoiceState {
  recordingState: VoiceRecordingState;
  recordingTime: number;
  transcribedText: string;
  isRecording: boolean;
  characterCount: number;
  inputMode: VoiceInputMode;
}

export interface IVoiceActions {
  startRecording: () => Promise<boolean>;
  stopRecording: () => Promise<{ text: string; cancelled: boolean }>;
  resetState: () => void;
  formatTime: (ms: number) => string;
  toggleInputMode: () => void;
}

export interface IVoiceError {
  code: string;
  message: string;
  type: "permission" | "hardware" | "network" | "unknown";
}

export const MIN_TRANSCRIPTION_CHARACTERS = 25;
export const MAX_TRANSCRIPTION_CHARACTERS = 2000;
