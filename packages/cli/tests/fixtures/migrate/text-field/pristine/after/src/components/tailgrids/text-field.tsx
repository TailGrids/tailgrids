"use client";

import { cn } from "@/utils/cn";
import {
  TextField as TextFieldPrimitive,
  type TextFieldProps as TextFieldPrimitiveProps
} from "react-aria-components";

export interface TextFieldProps extends Omit<
  TextFieldPrimitiveProps,
  "className"
> {
  className?: string;
  state?: "default" | "success";
}

export function TextField({ className, state, ...props }: TextFieldProps) {
  return (
    <TextFieldPrimitive
      data-slot="field"
      data-state={state}
      className={cn("group/field flex w-full flex-col gap-2", className)}
      {...props}
    />
  );
}
