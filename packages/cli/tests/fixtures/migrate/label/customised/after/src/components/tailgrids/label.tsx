"use client";

import { cn } from "@/utils/cn";
import {
  Label as AriaLabel,
  type LabelProps as AriaLabelProps
} from "react-aria-components";

export interface LabelProps extends AriaLabelProps {}

export function Label({ className, ...props }: LabelProps) {
  return (
    <AriaLabel
      className={cn("text-sm font-normal text-foreground", className)}
      {...props}
    />
  );
}

export const localTweak = true;
