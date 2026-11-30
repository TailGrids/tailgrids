"use client";

import { cn } from "@/utils/cn";
import { Check, Minus } from "@tailgrids/icons";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Checkbox as CheckboxPrimitive,
  composeRenderProps,
  type CheckboxProps as CheckboxPrimitiveProps
} from "react-aria-components";

export const checkboxVariants = cva(
  "grid shrink-0 place-content-center rounded border border-input bg-background text-primary-foreground transition group-data-[hovered]/checkbox:border-primary group-data-[focus-visible]/checkbox:border-ring/50 group-data-[focus-visible]/checkbox:ring-4 group-data-[focus-visible]/checkbox:ring-ring/20 group-data-[invalid]/checkbox:border-destructive group-data-[invalid]/checkbox:ring-4 group-data-[invalid]/checkbox:ring-destructive/20 group-data-[selected]/checkbox:border-primary group-data-[selected]/checkbox:bg-primary group-data-[indeterminate]/checkbox:border-primary group-data-[indeterminate]/checkbox:bg-primary dark:bg-input/30",
  {
    variants: {
      size: {
        sm: "size-4 rounded [&_svg]:size-3",
        md: "size-5 rounded-md [&_svg]:size-3.5"
      }
    },
    defaultVariants: {
      size: "sm"
    }
  }
);

export type CheckboxProps = Omit<CheckboxPrimitiveProps, "className"> &
  VariantProps<typeof checkboxVariants> & {
    className?: string;
  };

export function Checkbox({
  className,
  size = "sm",
  children,
  ...props
}: CheckboxProps) {
  return (
    <CheckboxPrimitive
      data-slot="checkbox"
      data-size={size}
      className={cn(
        "group/checkbox inline-flex w-fit cursor-pointer items-center gap-3 outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:pointer-events-none",
        className
      )}
      {...props}
    >
      {composeRenderProps(
        children,
        (children, { isSelected, isIndeterminate }) => (
          <>
            <span
              data-slot="checkbox-indicator"
              className={checkboxVariants({ size })}
            >
              {isIndeterminate ? <Minus /> : isSelected ? <Check /> : null}
            </span>
            {children}
          </>
        )
      )}
    </CheckboxPrimitive>
  );
}
