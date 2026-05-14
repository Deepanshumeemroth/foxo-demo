"use client";

import { useEffect } from "react";
import { CheckCircle2, Users, AlertCircle, CalendarDays, Clock } from "lucide-react";
import { useDoctorStore } from "@/features/doctor/store/doctorStore";
import { VirtualizedPatientList } from "@/features/doctor/components/VirtualizedPatientList";
import { MedicationCard } from "@/components/molecules/MedicationCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/ui/theme-toggle";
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

const CONDITION_VARIANT: Record<string, "rose" | "warning" | "info"> = {
  Hypertension: "rose",
  Diabetes: "warning",
  Asthma: "info",
};

const STATS = [
  { label: "Total Patients", value: "50", Icon: Users,        cls: "stat-blue"  },
  { label: "Critical",       value: "3",  Icon: AlertCircle,  cls: "stat-red"   },
  { label: "Today",          value: "12", Icon: CalendarDays, cls: "stat-green" },
  { label: "Pending",        value: "7",  Icon: Clock,        cls: "stat-amber" },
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
const CHART_H = 100;

function VitalsChart({ patient }: { patient: Patient }) {
  return (
    <div className="px-5 pb-5">
      <div className="flex items-end gap-2" style={{ height: CHART_H }}>
        {VITALS.map((b) => (
          <div key={b.label} className="flex-1 flex flex-col items-center gap-0.5 h-full justify-end">
            <div className="w-full rounded-t bg-primary" style={{ height: Math.round((b.systolic / CHART_MAX) * CHART_H) }} title={`Systolic: ${b.systolic}`} />
            <div className="w-full rounded-t bg-primary/30" style={{ height: Math.round((b.diastolic / CHART_MAX) * CHART_H) }} title={`Diastolic: ${b.diastolic}`} />
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-1.5">
        {VITALS.map((b) => <div key={b.label} className="flex-1 text-center text-xs text-muted-foreground">{b.label}</div>)}
      </div>
      <Separator className="mt-3 mb-2" />
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-primary inline-block" />
          <span className="text-xs text-muted-foreground">Systolic</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-primary/30 inline-block" />
          <span className="text-xs text-muted-foreground">Diastolic</span>
        </div>
        <span className="ml-auto text-xs text-muted-foreground">Last 7 days · {patient.name.split(" ")[0]}</span>
      </div>
    </div>
  );
}

export function DoctorDashboardContainer() {
  const { patients, activeChatPatientId, setPatients, setActiveChatPatient } = useDoctorStore();

  useEffect(() => { setPatients(MOCK_PATIENTS); }, [setPatients]);

  const activePatient = activeChatPatientId ? patients.entities[activeChatPatientId] : null;
  const patientList = patients.ids.map((id) => patients.entities[id]);
  const initials = activePatient?.name.split(" ").map((w) => w[0]).join("").slice(0, 2) ?? "";

  return (
    <div className="flex h-screen bg-muted/30 overflow-hidden">

      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col">
        <div className="flex items-center gap-2 px-4 py-4 border-b border-sidebar-border">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-sm">Foxo Health</span>
          <Badge variant="secondary" className="ml-auto text-xs">{patientList.length}</Badge>
          <ThemeToggle />
        </div>
        <div className="flex-1 overflow-hidden">
          <VirtualizedPatientList
            patients={patientList}
            activeChatPatientId={activeChatPatientId}
            onSelectPatient={setActiveChatPatient}
          />
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        {activePatient ? (
          <div className="p-6 space-y-5">

            {/* Patient header */}
            <Card>
              <CardContent className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 rounded-xl">
                    <AvatarFallback className="rounded-xl bg-gradient-to-br from-primary to-indigo-600 text-primary-foreground font-bold text-base">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h1 className="text-lg font-bold leading-tight">{activePatient.name}</h1>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-sm text-muted-foreground">Age {activePatient.age}</span>
                      <span className="text-muted-foreground">·</span>
                      <Badge variant={CONDITION_VARIANT[activePatient.condition] ?? "secondary"}>
                        {activePatient.condition}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button variant="outline" size="sm">Message</Button>
                  <Button size="sm">Schedule</Button>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              {STATS.map(({ label, value, Icon, cls }) => (
                <div key={label} className={`rounded-xl p-4 flex flex-col gap-1 ${cls}`}>
                  <Icon className="w-5 h-5" />
                  <span className="text-2xl font-bold leading-none mt-1">{value}</span>
                  <span className="text-xs font-medium opacity-75">{label}</span>
                </div>
              ))}
            </div>

            {/* Vitals chart */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Blood Pressure Trend</CardTitle>
                  <Badge variant="outline" className="text-xs font-normal">Weekly</Badge>
                </div>
              </CardHeader>
              <Separator />
              <VitalsChart patient={activePatient} />
            </Card>

            {/* Medications */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Current Medications</CardTitle>
                  <Button variant="ghost" size="sm" className="text-xs h-7">+ Add</Button>
                </div>
              </CardHeader>
              <Separator />
              <CardContent className="pt-4">
                <div className="grid grid-cols-2 gap-3">
                  {activePatient.medications.map((med) => (
                    <MedicationCard key={med.id} medication={med} />
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-5 text-center px-8">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Users className="w-7 h-7 text-primary" />
            </div>
            <div>
              <p className="font-semibold">No patient selected</p>
              <p className="text-sm text-muted-foreground mt-1">Pick a patient from the sidebar to view their record</p>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
              {STATS.map(({ label, value, Icon, cls }) => (
                <div key={label} className={`rounded-xl p-4 flex flex-col gap-1 ${cls}`}>
                  <Icon className="w-5 h-5" />
                  <span className="text-2xl font-bold">{value}</span>
                  <span className="text-xs font-medium opacity-75">{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
