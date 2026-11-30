"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Button as ButtonPrimitive,
  type ButtonProps as ButtonPrimitiveProps,
  Group as GroupPrimitive,
  NumberField as NumberFieldPrimitive,
  type GroupProps as GroupPrimitiveProps,
  type NumberFieldProps as NumberFieldPrimitiveProps
} from "react-aria-components";

export type NumberFieldProps = NumberFieldPrimitiveProps;

export function NumberField({ className, ...props }: NumberFieldProps) {
  return (
    <NumberFieldPrimitive
      data-slot="number-field"
      className={cn("group/field flex w-full flex-col gap-2", className)}
      {...props}
    />
  );
}

export const numberFieldGroupVariants = cva("relative w-fit");

export type NumberFieldGroupProps = GroupPrimitiveProps;

export function NumberFieldGroup({
  className,
  ...props
}: NumberFieldGroupProps) {
  return (
    <GroupPrimitive
      data-slot="number-field-group"
      className={cn(numberFieldGroupVariants(), className)}
      {...props}
    />
  );
}

export const numberFieldActionVariants = cva(
  "absolute top-1/2 h-[calc(100%-2px)] -translate-y-1/2 border-input px-2 text-title transition-colors duration-300 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:opacity-50 [:where([slot=decrement])]:left-px [:where([slot=decrement])]:rounded-l-lg [:where([slot=decrement])]:border-r [:where([slot=increment])]:right-px [:where([slot=increment])]:rounded-r-lg [:where([slot=increment])]:border-l [:where(&>svg)]:size-5"
);

export interface NumberFieldActionProps
  extends
    Omit<ButtonPrimitiveProps, "slot">,
    VariantProps<typeof numberFieldActionVariants> {
  slot: "decrement" | "increment";
}

export function NumberFieldAction({
  className,
  ...props
}: NumberFieldActionProps) {
  return (
    <ButtonPrimitive
      data-slot="number-field-action"
      className={cn(numberFieldActionVariants(), className)}
      {...props}
    />
  );
}
