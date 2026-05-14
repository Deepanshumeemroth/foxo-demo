import { baseService } from "./baseService";
import type { Patient } from "@/types";

export const patientService = {
  getAll: () => baseService.get<Patient[]>("/api/patients"),
  getById: (id: string) => baseService.get<Patient>(`/api/patients/${id}`),
};
