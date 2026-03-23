export enum MessageRole {
  USER = "user",
  ASSISTANT = "assistant",
  SYSTEM = "system",
}

export enum MessageType {
  TEXT = "text",
  AUDIO = "audio",
}

export interface IMessage {
  id: string;
  role: MessageRole;
  content: string;
  type: MessageType;
  timestamp: Date;
  audioUrl?: string;
  duration?: number;
  sourceModality?: "text" | "audio";
}

export interface ISuggestion {
  id: string;
  text: string;
  icon?: string;
}

export enum ChatState {
  WELCOME = "welcome",
  CONNECTING = "connecting",
  CHATTING = "chatting",
  SENDING = "sending",
  VOICE_MODE = "voice_mode",
  LOADING = "loading",
  ERROR = "error",
}

export interface IChatState {
  state: ChatState;
  messages: IMessage[];
  suggestions: ISuggestion[];
  isTyping: boolean;
  error?: string;
}

export interface IMessageInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onVoicePress?: () => void;
  isLoading?: boolean;
  placeholder?: string;
}

export interface IMessageBubbleProps {
  message: IMessage;
  isUser: boolean;
  index?: number;
}

export interface IMessageListProps {
  messages: IMessage[];
  isTyping?: boolean;
}

export interface IWelcomeStateProps {
  suggestions: ISuggestion[];
  onSuggestionPress: (suggestion: ISuggestion) => void;
  onInputChange: (text: string) => void;
  onSend: () => void;
  onVoicePress: () => void;
  inputValue: string;
}

export interface IVoiceModalProps {
  visible: boolean;
  onClose: () => void;
  isListening: boolean;
  isSpeaking: boolean;
  onStop: () => void;
}

export interface ISuggestionCardProps {
  suggestion: ISuggestion;
  onPress: () => void;
  index: number;
}

export interface IChatInterfaceProps {
  onNavigateBack?: () => void;
  onStartConversation?: (initialMessage?: string) => void;
  onSelectConversation?: (conversationId: string) => void;
}

export enum InputMode {
  TEXT = "text",
  VOICE = "voice",
}

export interface IUseChat {
  messages: IMessage[];
  suggestions: ISuggestion[];
  chatState: ChatState;
  inputValue: string;
  isTyping: boolean;
  error?: string;
  inputMode: InputMode;
  setInputValue: (value: string) => void;
  sendMessage: (content?: string) => void;
  selectSuggestion: (suggestion: ISuggestion) => void;
  toggleInputMode: () => void;
  clearError: () => void;
  resetChat: () => void;
}

export interface IUseVoiceModal {
  isVisible: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  openModal: () => void;
  closeModal: () => void;
  startListening: () => void;
  stopListening: () => void;
  handleSpeaking: (speaking: boolean) => void;
}
