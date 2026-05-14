"use client";

import { CSSProperties, useState } from "react";
import { List } from "react-window";
import type { Patient } from "@/types";

interface RowProps {
  patients: Patient[];
  activeChatPatientId: string | null;
  onSelectPatient: (id: string) => void;
}

interface Props {
  patients: Patient[];
  activeChatPatientId: string | null;
  onSelectPatient: (id: string) => void;
}

const ROW_HEIGHT = 68;

const CONDITION_BADGE: Record<string, string> = {
  Hypertension: "bg-rose-100 text-rose-700",
  Diabetes:     "bg-amber-100 text-amber-700",
  Asthma:       "bg-sky-100 text-sky-700",
};

function PatientRow({
  index,
  style,
  patients,
  activeChatPatientId,
  onSelectPatient,
}: {
  index: number;
  style: CSSProperties;
  ariaAttributes: object;
} & RowProps) {
  const patient = patients[index];
  const isActive = patient.id === activeChatPatientId;
  const initials = patient.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div style={style} className="px-2 py-1">
      <div
        onClick={() => onSelectPatient(patient.id)}
        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-100 h-full ${
          isActive
            ? "bg-blue-50 ring-1 ring-blue-200"
            : "hover:bg-gray-50"
        }`}
      >
        {/* Avatar */}
        <div
          className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${
            isActive ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"
          }`}
        >
          {initials}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium truncate leading-tight ${isActive ? "text-blue-700" : "text-gray-900"}`}>
            {patient.name}
          </p>
          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            <span className="text-xs text-gray-400">Age {patient.age}</span>
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full font-medium leading-none ${
                CONDITION_BADGE[patient.condition] ?? "bg-gray-100 text-gray-600"
              }`}
            >
              {patient.condition}
            </span>
          </div>
        </div>

        {/* Active dot */}
        {isActive && <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-500" />}
      </div>
    </div>
  );
}

export function VirtualizedPatientList({ patients, activeChatPatientId, onSelectPatient }: Props) {
  const [query, setQuery] = useState("");

  const filtered = query.trim()
    ? patients.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.condition.toLowerCase().includes(query.toLowerCase())
      )
    : patients;

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="px-3 py-2.5 border-b border-gray-100">
        <div className="relative">
          <svg
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patients..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Virtualized list */}
      <div className="flex-1 overflow-hidden">
        {filtered.length === 0 ? (
          <p className="text-center text-xs text-gray-400 mt-10">No patients found</p>
        ) : (
          <div style={{ height: "100%" }}>
            <List<RowProps>
              rowCount={filtered.length}
              rowHeight={ROW_HEIGHT}
              rowComponent={PatientRow}
              rowProps={{ patients: filtered, activeChatPatientId, onSelectPatient }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
