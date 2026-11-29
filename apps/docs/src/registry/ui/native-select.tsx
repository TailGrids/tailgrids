"use client";

import { cn } from "@/utils/cn";
import { ChevronDown } from "@tailgrids/icons";
import * as React from "react";

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default";
  /**
   * Error styling follows `isInvalid` (or `aria-invalid`), per D04. Success
   * uses `state="success"`, which v3 kept.
   */
  isInvalid?: boolean;
  state?: "default" | "success";
  placeholder?: string;
};

function NativeSelect({
  className,
  size = "default",
  state = "default",
  isInvalid,
  placeholder,
  children,
  ...props
}: NativeSelectProps) {
  const invalid = isInvalid || props["aria-invalid"] === true;
  return (
    <div
      data-slot="native-select-wrapper"
      data-size={size}
      data-state={state}
      className="group/native-select relative w-full has-[select:disabled]:opacity-50"
    >
      <select
        data-slot="native-select"
        data-size={size}
        data-state={state}
        className={cn(
          "peer w-full min-w-0 appearance-none rounded-lg border border-input bg-background px-4 py-2.5 pr-11 text-title outline-none transition-colors focus-visible:border-ring/50 focus-visible:ring-4 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:cursor-not-allowed dark:bg-input/30",
          "data-[state=success]:border-success data-[state=success]:focus-visible:ring-success/20",
          "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/20",
          "data-[size=sm]:rounded-md data-[size=sm]:px-3 data-[size=sm]:py-1.5 data-[size=sm]:pr-9 data-[size=sm]:text-sm",
          className
        )}
        aria-invalid={invalid || props["aria-invalid"] || undefined}
        {...props}
      >
        {placeholder && (
          <NativeSelectOption hidden value="">
            {placeholder}
          </NativeSelectOption>
        )}

        {children}
      </select>

      <span
        aria-hidden="true"
        data-slot="native-select-icon"
        className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-muted-foreground select-none group-data-[size=sm]/native-select:right-3"
      >
        <ChevronDown className="size-5 group-data-[size=sm]/native-select:size-4" />
      </span>
    </div>
  );
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
export type { NativeSelectProps };
