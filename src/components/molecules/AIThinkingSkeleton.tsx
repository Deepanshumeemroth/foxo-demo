import { Skeleton } from "@/components/ui/skeleton";
import { Loader2 } from "lucide-react";

export function AIThinkingSkeleton() {
  return (
    <div className="flex items-end gap-2 mb-4" role="status" aria-label="AI is thinking">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-xs font-bold text-white">
        AI
      </div>
      <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm w-72 space-y-2.5">
        <div className="flex items-center gap-2">
          <Loader2 className="w-3.5 h-3.5 text-emerald-500 animate-spin" />
          <span className="text-xs font-medium text-emerald-600">AI is thinking...</span>
        </div>
        <Skeleton className="h-2.5 w-full" />
        <Skeleton className="h-2.5 w-4/5" />
        <Skeleton className="h-2.5 w-3/5" />
      </div>
    </div>
  );
}
