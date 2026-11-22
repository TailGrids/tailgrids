"use client";

import { cn } from "@/utils/cn";
import * as React from "react";
import {
  Label as LabelPrimitive,
  ProgressBar as ProgressPrimitive,
  type LabelProps,
  type ProgressBarProps as ProgressPrimitiveProps
} from "react-aria-components";

type ProgressContextValue = {
  percentage?: number;
  isIndeterminate: boolean;
  valueText?: string;
};

const ProgressContext = React.createContext<ProgressContextValue | null>(null);

function useProgress() {
  const context = React.useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within a Progress.");
  }

  return context;
}

type ProgressProps = Omit<ProgressPrimitiveProps, "children" | "className"> & {
  children?: React.ReactNode;
  className?: string;
};

export function Progress({ className, children, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive
      data-slot="progress"
      className={cn("flex max-w-80 flex-wrap items-center gap-3", className)}
      {...props}
    >
      {({ percentage, valueText, isIndeterminate }) => (
        <ProgressContext value={{ percentage, valueText, isIndeterminate }}>
          {children}
        </ProgressContext>
      )}
    </ProgressPrimitive>
  );
}

export function ProgressTrack({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="progress-track"
      className={cn(
        "relative flex h-2 w-full items-center overflow-x-hidden rounded-full bg-muted",
        className
      )}
      {...props}
    />
  );
}

export function ProgressIndicator({
  className,
  style,
  ...props
}: React.ComponentProps<"span">) {
  const { percentage, isIndeterminate } = useProgress();

  return (
    <span
      data-slot="progress-indicator"
      className={cn("h-full bg-primary transition-all", className)}
      style={{
        ...style,
        width: `${isIndeterminate ? 100 : (percentage ?? 0)}%`
      }}
      {...props}
    />
  );
}

export function ProgressLabel({ className, ...props }: LabelProps) {
  return (
    <LabelPrimitive
      data-slot="progress-label"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  );
}

type ProgressValueProps = Omit<React.ComponentProps<"span">, "children"> & {
  children?: (value: string) => React.ReactNode;
};

export function ProgressValue({
  className,
  children,
  ...props
}: ProgressValueProps) {
  const { valueText } = useProgress();

  return (
    <span
      data-slot="progress-value"
      className={cn(
        "text-sm font-medium leading-none text-foreground tabular-nums",
        className
      )}
      {...props}
    >
      {children && valueText != null ? children(valueText) : valueText}
    </span>
  );
}
