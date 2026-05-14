import { NextRequest } from "next/server";
import { createUIMessageStream, createUIMessageStreamResponse } from "ai";

const TRIAGE_RESPONSE =
  "Based on your symptoms, this appears to be a moderate-priority case. " +
  "Your reported fever of 38.5°C combined with fatigue suggests a possible viral infection. " +
  "I recommend rest, hydration, and monitoring your temperature every 4 hours. " +
  "If fever exceeds 39.5°C or symptoms worsen within 24 hours, please seek immediate care. " +
  "A telehealth consultation has been scheduled for tomorrow at 10:00 AM.";

export async function POST(req: NextRequest) {
  void req; // messages available via req.json() for future routing

  const textId = "text-1";
  const words = TRIAGE_RESPONSE.split(" ");

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      // Signal start of a text part
      writer.write({ type: "text-start", id: textId });

      // Stream word by word
      for (const word of words) {
        writer.write({ type: "text-delta", id: textId, delta: word + " " });
        await new Promise((r) => setTimeout(r, 60));
      }

      // Signal end of text part
      writer.write({ type: "text-end", id: textId });
    },
  });

  return createUIMessageStreamResponse({ stream });
}
