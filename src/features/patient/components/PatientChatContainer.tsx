"use client";

import { UIMessage } from "ai";
import { usePatientChat } from "@/features/patient/hooks/usePatientChat";
import { ChatView } from "@/features/patient/components/ChatView";
import type { ChatMessage } from "@/types";

function extractText(msg: UIMessage): string {
  return msg.parts
    .filter((p) => p.type === "text")
    .map((p) => (p as { type: "text"; text: string }).text)
    .join("");
}

/**
 * Smart Container (CCDAO: Controller layer)
 * Owns state, adapts SDK types → domain types, passes props to dumb ChatView.
 */
export function PatientChatContainer() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, isSubmitted, error } =
    usePatientChat();

  const typedMessages: ChatMessage[] = messages
    .filter((m) => m.role === "user" || m.role === "assistant")
    .map((m) => ({
      id: m.id,
      role: m.role as "user" | "assistant",
      content: extractText(m),
    }));

  return (
    <ChatView
      messages={typedMessages}
      input={input}
      isLoading={isLoading}
      isSubmitted={isSubmitted}
      error={error}
      onInputChange={handleInputChange}
      onSubmit={handleSubmit}
    />
  );
}
