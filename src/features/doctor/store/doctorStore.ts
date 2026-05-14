import { create } from "zustand";
import type { NormalizedPatients, Patient } from "@/types";

interface DoctorStore {
  patients: NormalizedPatients;
  activeChatPatientId: string | null;
  setPatients: (patients: Patient[]) => void;
  setActiveChatPatient: (id: string | null) => void;
}

export const useDoctorStore = create<DoctorStore>((set) => ({
  patients: { ids: [], entities: {} },
  activeChatPatientId: null,

  setPatients: (patients) =>
    set({
      patients: {
        ids: patients.map((p) => p.id),
        entities: Object.fromEntries(patients.map((p) => [p.id, p])),
      },
    }),

  setActiveChatPatient: (id) => set({ activeChatPatientId: id }),
}));
