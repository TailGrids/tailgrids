"use client";

import { cn } from "@/utils/cn";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { cva, type VariantProps } from "class-variance-authority";

type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

const scrollBarStyles = cva(
  "flex touch-none rounded-[inherit] bg-muted p-px transition-colors select-none",
  {
    variants: {
      orientation: {
        vertical: "h-full w-2.5 border-x border-x-transparent",
        horizontal: "h-2.5 flex-col border-y border-y-transparent"
      }
    },
    defaultVariants: {
      orientation: "vertical"
    }
  }
);

const scrollBarThumbStyles = cva("relative flex-1 rounded-full bg-border");

interface ScrollBarProps
  extends
    Omit<ScrollAreaPrimitive.Scrollbar.Props, "orientation">,
    VariantProps<typeof scrollBarStyles> {}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollBarProps) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation || "vertical"}
      orientation={orientation || "vertical"}
      className={cn(scrollBarStyles({ orientation }), className)}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className={cn(scrollBarThumbStyles())}
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

type ScrollAreaProps = ScrollAreaPrimitive.Root.Props & {
  orientation?: ScrollAreaOrientation;
};

function ScrollArea({
  className,
  children,
  orientation = "vertical",
  ...props
}: ScrollAreaProps) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-4 focus-visible:ring-ring/20"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      {orientation !== "horizontal" && <ScrollBar orientation="vertical" />}
      {orientation !== "vertical" && <ScrollBar orientation="horizontal" />}
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

export { ScrollArea, type ScrollAreaOrientation };
