import { Skeleton } from "@/components/tailgrids/core/skeleton";
import { Skeleton as UISkeleton } from "@/components/ui/skeleton";

export function Page() {
  return (
    <div>
      <Skeleton className="h-4 w-1/2" />
      <UISkeleton className="h-4" />
    </div>
  );
}
