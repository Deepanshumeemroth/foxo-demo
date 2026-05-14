"use client";

import { useEffect } from "react";
import { useDoctorStore } from "@/features/doctor/store/doctorStore";
import { VirtualizedPatientList } from "@/features/doctor/components/VirtualizedPatientList";
import { MedicationCard } from "@/components/molecules/MedicationCard";
import type { Patient } from "@/types";

const MOCK_PATIENTS: Patient[] = Array.from({ length: 50 }, (_, i) => ({
  id: `p-${i}`,
  name: ["Emma Wilson", "James Carter", "Sofia Patel", "Liam Johnson", "Olivia Chen",
         "Noah Davis", "Ava Martinez", "Ethan Brown", "Isabella Lee", "Mason Taylor"][i % 10] + ` (${i + 1})`,
  age: 28 + (i % 55),
  condition: i % 3 === 0 ? "Hypertension" : i % 3 === 1 ? "Diabetes" : "Asthma",
  medications: [
    { id: `m-${i}-1`, name: i % 3 === 1 ? "Metformin" : "Amlodipine", dosage: i % 3 === 1 ? "500mg" : "5mg", frequency: "Twice daily" },
    { id: `m-${i}-2`, name: "Lisinopril", dosage: "10mg", frequency: "Once daily" },
  ],
}));

const CONDITION_STYLES: Record<string, { badge: string; dot: string }> = {
  Hypertension: { badge: "bg-rose-100 text-rose-700", dot: "bg-rose-400" },
  Diabetes:     { badge: "bg-amber-100 text-amber-700", dot: "bg-amber-400" },
  Asthma:       { badge: "bg-sky-100 text-sky-700", dot: "bg-sky-400" },
};

const STATS = [
  { label: "Total Patients", value: "50", icon: "👥", bg: "#eff6ff", color: "#1d4ed8" },
  { label: "Critical",        value: "3",  icon: "🚨", bg: "#fff1f2", color: "#be123c" },
  { label: "Today",           value: "12", icon: "📋", bg: "#f0fdf4", color: "#15803d" },
  { label: "Pending",         value: "7",  icon: "⏳", bg: "#fffbeb", color: "#b45309" },
];

const VITALS = [
  { label: "Mon", systolic: 128, diastolic: 82 },
  { label: "Tue", systolic: 135, diastolic: 88 },
  { label: "Wed", systolic: 122, diastolic: 79 },
  { label: "Thu", systolic: 140, diastolic: 91 },
  { label: "Fri", systolic: 118, diastolic: 76 },
  { label: "Sat", systolic: 125, diastolic: 80 },
  { label: "Sun", systolic: 130, diastolic: 84 },
];

const CHART_MAX = 160;
const CHART_H = 100; // px — fixed pixel height for bar area

function VitalsChart({ patient }: { patient: Patient }) {
  return (
    <div className="px-5 pb-4">
      {/* Bar area — fixed pixel height so bars scale correctly */}
      <div className="flex items-end gap-2" style={{ height: CHART_H }}>
        {VITALS.map((b) => (
          <div key={b.label} className="flex-1 flex flex-col items-center gap-0.5 h-full justify-end">
            {/* Systolic bar */}
            <div
              className="w-full rounded-t bg-blue-500"
              style={{ height: Math.round((b.systolic / CHART_MAX) * CHART_H) }}
              title={`Systolic: ${b.systolic}`}
            />
            {/* Diastolic bar */}
            <div
              className="w-full rounded-t bg-blue-200"
              style={{ height: Math.round((b.diastolic / CHART_MAX) * CHART_H) }}
              title={`Diastolic: ${b.diastolic}`}
            />
          </div>
        ))}
      </div>

      {/* Day labels */}
      <div className="flex gap-2 mt-1.5">
        {VITALS.map((b) => (
          <div key={b.label} className="flex-1 text-center text-xs text-gray-400">
            {b.label}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-blue-500 inline-block" />
          <span className="text-xs text-gray-500">Systolic</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-blue-200 inline-block" />
          <span className="text-xs text-gray-500">Diastolic</span>
        </div>
        <span className="ml-auto text-xs text-gray-400">
          Last 7 days · {patient.name.split(" ")[0]}
        </span>
      </div>
    </div>
  );
}

export function DoctorDashboardContainer() {
  const { patients, activeChatPatientId, setPatients, setActiveChatPatient } = useDoctorStore();

  useEffect(() => {
    setPatients(MOCK_PATIENTS);
  }, [setPatients]);

  const activePatient = activeChatPatientId ? patients.entities[activeChatPatientId] : null;
  const patientList = patients.ids.map((id) => patients.entities[id]);
  const condStyle = activePatient ? CONDITION_STYLES[activePatient.condition] : null;

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">

      {/* ── Sidebar ── */}
      <aside className="w-64 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col">
        {/* Brand */}
        <div className="flex items-center gap-2 px-4 py-4 border-b border-gray-100">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <span className="font-bold text-gray-900 text-sm">Foxo Health</span>
          <span className="ml-auto text-xs bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full">
            {patientList.length}
          </span>
        </div>

        {/* Patient list */}
        <div className="flex-1 overflow-hidden">
          <VirtualizedPatientList
            patients={patientList}
            activeChatPatientId={activeChatPatientId}
            onSelectPatient={setActiveChatPatient}
          />
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 overflow-y-auto">
        {activePatient ? (
          <div className="p-6 space-y-5">

            {/* Patient header card */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-base flex-shrink-0">
                  {activePatient.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900 leading-tight">{activePatient.name}</h1>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-sm text-gray-500">Age {activePatient.age}</span>
                    <span className="text-gray-300">·</span>
                    {condStyle && (
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${condStyle.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${condStyle.dot}`} />
                        {activePatient.condition}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                  Message
                </button>
                <button className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                  Schedule
                </button>
              </div>
            </div>

            {/* Stats — 4 equal columns, inline styles for reliable colors */}
            <div className="grid grid-cols-4 gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl p-4 flex flex-col gap-1"
                  style={{ backgroundColor: s.bg }}
                >
                  <span className="text-xl leading-none">{s.icon}</span>
                  <span className="text-2xl font-bold leading-none mt-1" style={{ color: s.color }}>
                    {s.value}
                  </span>
                  <span className="text-xs font-medium" style={{ color: s.color, opacity: 0.75 }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Vitals chart */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-gray-50">
                <h3 className="text-sm font-semibold text-gray-800">Blood Pressure Trend</h3>
                <span className="text-xs text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-lg">
                  Weekly
                </span>
              </div>
              <VitalsChart patient={activePatient} />
            </div>

            {/* Medications */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-800">Current Medications</h3>
                <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">+ Add</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {activePatient.medications.map((med) => (
                  <MedicationCard key={med.id} medication={med} />
                ))}
              </div>
            </div>

          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center h-full gap-5 text-center px-8">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
              <svg className="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-gray-700">No patient selected</p>
              <p className="text-sm text-gray-400 mt-1">Pick a patient from the sidebar to view their record</p>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-xl p-4 flex flex-col gap-1" style={{ backgroundColor: s.bg }}>
                  <span className="text-xl">{s.icon}</span>
                  <span className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</span>
                  <span className="text-xs font-medium" style={{ color: s.color, opacity: 0.75 }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
