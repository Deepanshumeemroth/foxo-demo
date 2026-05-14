import { Skeleton } from "@/components/atoms/Skeleton";

/**
 * Molecule: AIThinkingSkeleton
 * - Shown while the AI stream hasn't started yet (submitted → streaming transition)
 * - Reserves the exact same layout space as a real assistant bubble → zero CLS
 * - Three shimmer lines mimic a short paragraph response
 */
export function AIThinkingSkeleton() {
  return (
    <div className="flex items-end gap-2 mb-4" role="status" aria-label="AI is thinking">
      {/* Avatar — matches ChatBubble assistant avatar exactly */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-xs font-bold text-white">
        AI
      </div>

      {/* Skeleton card */}
      <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm w-72 space-y-2.5">
        {/* Label row */}
        <div className="flex items-center gap-2 mb-1">
          {/* Spinning brain icon */}
          <svg
            className="w-3.5 h-3.5 text-emerald-500 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1 1 .03 2.798-1.414 2.798H4.213c-1.444 0-2.414-1.798-1.414-2.798L4.2 15.3"
            />
          </svg>
          <span className="text-xs font-medium text-emerald-600 tracking-wide">
            AI is thinking...
          </span>
        </div>

        {/* Shimmer lines — widths staggered to look like real text */}
        <Skeleton className="h-2.5 w-full rounded-full" />
        <Skeleton className="h-2.5 w-4/5 rounded-full" />
        <Skeleton className="h-2.5 w-3/5 rounded-full" />
      </div>
    </div>
  );
}
