import React from "react";

import type { IVoiceModalProps } from "../types/chat";
import { ConversationState } from "../types/conversation";

import { VoiceInterface } from "./VoiceInterface";

export const VoiceModal: React.FC<IVoiceModalProps> = ({
  visible,
  onClose,
  isListening,
  isSpeaking,
  onStop,
}) => {
  return (
    <VoiceInterface
      visible={visible}
      state={ConversationState.TALKING}
      onClose={onClose}
      onStop={onStop}
      onPause={() => {}}
      isListening={isListening}
      isSpeaking={isSpeaking}
    />
  );
};
