import { Skeleton } from "@/components/atoms/Skeleton";

interface Props {
  isLoading: boolean;
  children?: React.ReactNode;
}

/**
 * Reserves a fixed 240px height to prevent Cumulative Layout Shift (CLS)
 * while AI-generated chart data is being fetched.
 */
export function ChartPlaceholder({ isLoading, children }: Props) {
  return (
    <div className="w-full h-60 rounded-xl overflow-hidden">
      {isLoading ? <Skeleton className="w-full h-full" /> : children}
    </div>
  );
}
