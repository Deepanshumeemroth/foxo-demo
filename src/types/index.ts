export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  medications: Medication[];
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
}

export interface NormalizedPatients {
  ids: string[];
  entities: Record<string, Patient>;
}
