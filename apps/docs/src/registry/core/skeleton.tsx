import { cn } from "@/utils/cn";
import type { ComponentProps } from "react";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("h-3 animate-pulse rounded-full bg-muted", className)}
      {...props}
    />
  );
}
