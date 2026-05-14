"use client";

import { FormEvent, ChangeEvent, useRef, useEffect } from "react";
import { Send, Stethoscope } from "lucide-react";
import type { ChatMessage } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AIThinkingSkeleton } from "@/components/molecules/AIThinkingSkeleton";
import { ChatBubble } from "@/components/atoms/ChatBubble";
import { ThemeToggle } from "@/components/ui/theme-toggle";

interface Props {
  messages: ChatMessage[];
  input: string;
  isLoading: boolean;
  isSubmitted?: boolean;
  error: Error | undefined;
  onInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

const QUICK_PROMPTS = [
  "I have a fever and sore throat",
  "Chest pain since this morning",
  "Severe headache for 2 days",
  "Difficulty breathing",
];

export function ChatView({ messages, input, isLoading, isSubmitted, error, onInputChange, onSubmit }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  function handleQuickPrompt(text: string) {
    onInputChange({ target: { value: text } } as ChangeEvent<HTMLInputElement>);
    inputRef.current?.focus();
  }

  return (
    <div className="flex flex-col h-screen bg-muted/30">
      {/* Header */}
      <header className="flex-shrink-0 bg-background border-b px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-sm">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-semibold">AI Health Assistant</h1>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-xs text-muted-foreground">Online · Triage Assessment</p>
            </div>
          </div>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Messages */}
      <ScrollArea className="flex-1 px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
                <Stethoscope className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <p className="font-medium">How are you feeling today?</p>
                <p className="text-muted-foreground text-sm mt-1">Describe your symptoms and I&apos;ll help assess your condition.</p>
              </div>
              <div className="grid grid-cols-2 gap-2 w-full max-w-md">
                {QUICK_PROMPTS.map((prompt) => (
                  <Button
                    key={prompt}
                    variant="outline"
                    size="sm"
                    className="text-left h-auto py-2.5 px-3 justify-start text-xs font-normal"
                    onClick={() => handleQuickPrompt(prompt)}
                  >
                    {prompt}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => <ChatBubble key={m.id} role={m.role} content={m.content} />)}

          {isSubmitted && <AIThinkingSkeleton />}

          {isLoading && !isSubmitted && (
            <div className="flex items-end gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                AI
              </div>
              <div className="bg-card border rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1 items-center h-4">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="flex justify-center mb-4">
              <p className="text-xs text-destructive bg-destructive/10 border border-destructive/20 px-4 py-2 rounded-lg">
                Something went wrong. Please try again.
              </p>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="flex-shrink-0 bg-background border-t px-4 py-4">
        <form onSubmit={onSubmit} className="max-w-3xl mx-auto flex items-center gap-3">
          <Input
            ref={inputRef}
            value={input}
            onChange={onInputChange}
            placeholder="Describe your symptoms..."
            className="flex-1 h-11 rounded-xl bg-muted/50 border-muted-foreground/20 focus-visible:bg-background"
          />
          <Button type="submit" disabled={isLoading || !input.trim()} size="lg" className="rounded-xl px-5 gap-2">
            Send <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
