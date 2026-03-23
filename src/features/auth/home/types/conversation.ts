export enum ConversationState {
  CONNECTING = "connecting",
  READY = "ready",
  TALKING = "talking",
  IA_RESPONDING = "ia_responding",
  USER_SPEAKING = "user_speaking",
  ERROR = "error",
}

export interface IConversationState {
  state: ConversationState;
  error?: string;
  isAISpeaking?: boolean;
}

export interface IConversationActions {
  startConversation: () => Promise<void>;
  endConversation: () => Promise<void>;
  pauseConversation: () => void;
}

export type IUseConversation = IConversationState & IConversationActions;

export interface IRealtimeToken {
  token: string;
  expires_at: number;
  session_id?: string;
  model?: string;
  voice?: string;
  modality?: string;
  conversation_id?: string;
  initial_context?: string;
}

interface IOpenAIBaseEvent {
  type: string;
  event_id?: string;
}

interface ISessionEvent extends IOpenAIBaseEvent {
  type: "session.created" | "session.updated";
  session?: {
    id?: string;
    turn_detection?: {
      type: string;
      threshold?: number;
      prefix_padding_ms?: number;
      silence_duration_ms?: number;
      create_response?: boolean;
    };
  };
}

interface IAudioBufferEvent extends IOpenAIBaseEvent {
  type:
    | "input_audio_buffer.speech_started"
    | "input_audio_buffer.speech_stopped"
    | "input_audio_buffer.committed"
    | "input_audio_buffer.cleared";
  audio_start_ms?: number;
  audio_end_ms?: number;
}

interface IResponseEvent extends IOpenAIBaseEvent {
  type:
    | "response.created"
    | "response.done"
    | "response.output_item.added"
    | "response.output_item.done"
    | "response.content_part.added"
    | "response.content_part.done";
  response?: {
    id?: string;
    status?: string;
  };
  item?: {
    type?: string;
    role?: string;
  };
  part?: {
    type?: string;
  };
}

interface IAudioDeltaEvent extends IOpenAIBaseEvent {
  type: "response.audio.delta" | "response.audio.done";
  delta?: string;
}

interface ITextEvent extends IOpenAIBaseEvent {
  type:
    | "response.text.delta"
    | "response.text.done"
    | "response.audio_transcript.delta"
    | "response.audio_transcript.done";
  delta?: string;
  text?: string;
  transcript?: string;
}

interface IConversationEvent extends IOpenAIBaseEvent {
  type:
    | "conversation.item.created"
    | "conversation.item.truncated"
    | "conversation.item.deleted"
    | "conversation.updated"
    | "conversation.item.input_audio_transcription.completed";
  item?: {
    type?: string;
    role?: string;
  };
  transcript?: string;
}

interface IFunctionCallEvent extends IOpenAIBaseEvent {
  type:
    | "response.function_call_arguments.delta"
    | "response.function_call_arguments.done";
  delta?: string;
  arguments?: string;
}

interface IErrorEvent extends IOpenAIBaseEvent {
  type: "error";
  error?: {
    message?: string;
    type?: string;
    code?: string;
  };
}

interface IRateLimitsEvent extends IOpenAIBaseEvent {
  type: "rate_limits.updated";
  rate_limits?: Record<string, unknown>;
}

export type IOpenAIEvent =
  | ISessionEvent
  | IAudioBufferEvent
  | IResponseEvent
  | IAudioDeltaEvent
  | ITextEvent
  | IConversationEvent
  | IFunctionCallEvent
  | IErrorEvent
  | IRateLimitsEvent;
