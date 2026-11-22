"use client";

import { cn } from "@/utils/cn";
import * as React from "react";
import {
  Focusable,
  OverlayArrow,
  Tooltip as TooltipPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive
} from "react-aria-components";

export interface TooltipTriggerProps extends React.ComponentProps<
  typeof TooltipTriggerPrimitive
> {}

export function TooltipTrigger({
  delay = 0,
  children,
  ...props
}: TooltipTriggerProps) {
  const [trigger, tooltip] = React.Children.toArray(children);

  return (
    <TooltipTriggerPrimitive
      data-slot="tooltip-trigger"
      delay={delay}
      {...props}
    >
      <Focusable>
        {trigger as React.ComponentProps<typeof Focusable>["children"]}
      </Focusable>
      {tooltip}
    </TooltipTriggerPrimitive>
  );
}

export interface TooltipProps
  extends
    Omit<
      React.ComponentProps<typeof TooltipPrimitive>,
      "children" | "className"
    > {
  className?: string;
  children?: React.ReactNode;
}

export function Tooltip({
  className,
  placement = "top",
  offset = 8,
  crossOffset = 0,
  children,
  ...props
}: TooltipProps) {
  return (
    <TooltipPrimitive
      data-slot="tooltip"
      placement={placement}
      offset={offset}
      crossOffset={crossOffset}
      className={cn(
        "z-50 hidden rounded-lg border border-border bg-popover px-3 py-2 text-sm font-medium text-popover-foreground shadow-md outline-none sm:block",
        className
      )}
      {...props}
    >
      {children}
      <OverlayArrow data-slot="tooltip-arrow" className="group">
        <svg
          width={12}
          height={12}
          viewBox="0 0 12 12"
          className="block fill-popover stroke-1 stroke-border group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90"
        >
          <path d="M0 0 L6 6 L12 0" />
        </svg>
      </OverlayArrow>
    </TooltipPrimitive>
  );
}
