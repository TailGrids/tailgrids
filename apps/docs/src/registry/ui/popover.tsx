"use client";

import { cn } from "@/utils/cn";
import type { ComponentProps, ReactNode } from "react";
import {
  DialogTrigger,
  Heading,
  OverlayArrow,
  Popover as PopoverPrimitive,
  Text,
  type DialogTriggerProps,
  type PopoverProps as PopoverPrimitiveProps
} from "react-aria-components";

export interface PopoverTriggerProps extends DialogTriggerProps {}

export function PopoverTrigger({ ...props }: PopoverTriggerProps) {
  return <DialogTrigger data-slot="popover-trigger" {...props} />;
}

export interface PopoverProps
  extends Omit<PopoverPrimitiveProps, "className" | "children"> {
  className?: string;
  children?: ReactNode;
}

export function Popover({
  className,
  placement = "bottom",
  offset = 8,
  crossOffset = 0,
  children,
  ...props
}: PopoverProps) {
  return (
    <PopoverPrimitive
      data-slot="popover-content"
      placement={placement}
      offset={offset}
      crossOffset={crossOffset}
      className={cn(
        "rounded-xl border border-border bg-popover p-5 pt-3 text-foreground outline-none",
        className
      )}
      {...props}
    >
      {children}
      <OverlayArrow data-slot="popover-arrow" className="group">
        <svg
          width={12}
          height={12}
          viewBox="0 0 12 12"
          className="block fill-popover stroke-1 stroke-border group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90"
        >
          <path d="M0 0 L6 6 L12 0" />
        </svg>
      </OverlayArrow>
    </PopoverPrimitive>
  );
}

export interface PopoverHeaderProps extends ComponentProps<"div"> {}

export function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export interface PopoverTitleProps extends Omit<
  ComponentProps<typeof Heading>,
  "slot"
> {}

export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <Heading
      data-slot="popover-title"
      className={cn("text-base font-semibold text-title", className)}
      {...props}
    />
  );
}

export interface PopoverDescriptionProps extends Omit<
  ComponentProps<typeof Text>,
  "slot"
> {}

export function PopoverDescription({
  className,
  ...props
}: PopoverDescriptionProps) {
  return (
    <Text
      data-slot="popover-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
