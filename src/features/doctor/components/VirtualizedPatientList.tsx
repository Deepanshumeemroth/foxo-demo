"use client";

import { CSSProperties, useState } from "react";
import { Search } from "lucide-react";
import { List } from "react-window";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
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

const CONDITION_VARIANT: Record<string, "rose" | "warning" | "info"> = {
  Hypertension: "rose",
  Diabetes: "warning",
  Asthma: "info",
};

function PatientRow({ index, style, patients, activeChatPatientId, onSelectPatient }: {
  index: number; style: CSSProperties; ariaAttributes: object;
} & RowProps) {
  const patient = patients[index];
  const isActive = patient.id === activeChatPatientId;
  const initials = patient.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div style={style} className="px-2 py-1">
      <div
        onClick={() => onSelectPatient(patient.id)}
        className={cn(
          "flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors h-full",
          isActive ? "bg-primary/10 ring-1 ring-primary/30" : "hover:bg-muted"
        )}
      >
        <Avatar className="w-9 h-9 flex-shrink-0">
          <AvatarFallback className={cn("text-xs font-bold", isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <p className={cn("text-sm font-medium truncate leading-tight", isActive ? "text-primary" : "text-foreground")}>
            {patient.name}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-xs text-muted-foreground">Age {patient.age}</span>
            <Badge variant={CONDITION_VARIANT[patient.condition] ?? "secondary"} className="text-[10px] px-1.5 py-0">
              {patient.condition}
            </Badge>
          </div>
        </div>
        {isActive && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
      </div>
    </div>
  );
}

export function VirtualizedPatientList({ patients, activeChatPatientId, onSelectPatient }: Props) {
  const [query, setQuery] = useState("");
  const filtered = query.trim()
    ? patients.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.condition.toLowerCase().includes(query.toLowerCase())
      )
    : patients;

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2.5 border-b">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patients..."
            className="pl-8 h-8 text-xs bg-muted/50"
          />
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        {filtered.length === 0 ? (
          <p className="text-center text-xs text-muted-foreground mt-10">No patients found</p>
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
