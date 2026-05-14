import { Pill } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Medication } from "@/types";

export function MedicationCard({ medication }: { medication: Medication }) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-default">
      <CardContent className="p-4 flex items-start gap-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5">
          <Pill className="w-4 h-4 text-primary" />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-sm text-card-foreground truncate">{medication.name}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{medication.dosage}</p>
          <Badge variant="secondary" className="mt-1.5 text-xs">{medication.frequency}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
