import { cn } from "@/utils/cn";
import type { ComponentProps, CSSProperties } from "react";

export type AspectRatioProps = ComponentProps<"div"> & {
  ratio?: number;
};

export function AspectRatio({
  ratio = 16 / 9,
  className,
  style,
  ...props
}: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ "--ratio": ratio, ...style } as CSSProperties}
      className={cn(
        "relative bg-card text-card-foreground border border-border aspect-(--ratio) w-full overflow-hidden",
        className
      )}
      {...props}
    />
  );
}
