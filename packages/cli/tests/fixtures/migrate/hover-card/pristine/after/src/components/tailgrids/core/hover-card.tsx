"use client";

import { cn } from "@/utils/cn";
import * as React from "react";
import {
  Focusable,
  Tooltip as TooltipPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive
} from "react-aria-components";

export interface HoverCardTriggerProps extends React.ComponentProps<
  typeof TooltipTriggerPrimitive
> {}

export function HoverCardTrigger({
  delay = 200,
  children,
  ...props
}: HoverCardTriggerProps) {
  const [trigger, content] = React.Children.toArray(children);

  return (
    <TooltipTriggerPrimitive
      data-slot="hover-card-trigger"
      delay={delay}
      {...props}
    >
      <Focusable>
        {trigger as React.ComponentProps<typeof Focusable>["children"]}
      </Focusable>
      {content}
    </TooltipTriggerPrimitive>
  );
}

export interface HoverCardProps
  extends
    Omit<
      React.ComponentProps<typeof TooltipPrimitive>,
      "children" | "className"
    > {
  className?: string;
  children?: React.ReactNode;
}

export function HoverCard({
  className,
  placement = "bottom",
  offset = 4,
  crossOffset = 0,
  children,
  ...props
}: HoverCardProps) {
  return (
    <TooltipPrimitive
      data-slot="hover-card-content"
      placement={placement}
      offset={offset}
      crossOffset={crossOffset}
      className={cn(
        "z-50 w-64 rounded-lg border border-border/50 bg-popover p-2.5 text-sm text-foreground shadow-md outline-none duration-100",
        className
      )}
      {...props}
    >
      {children}
    </TooltipPrimitive>
  );
}
