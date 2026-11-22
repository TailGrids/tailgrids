"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  composeRenderProps,
  Switch as SwitchPrimitive,
  type SwitchProps as SwitchPrimitiveProps
} from "react-aria-components";

export const switchVariants = cva(
  "relative shrink-0 rounded-full outline-none transition-colors group-data-[focus-visible]/switch:ring-4 group-data-[focus-visible]/switch:ring-ring/20 group-data-[invalid]/switch:ring-4 group-data-[invalid]/switch:ring-destructive/20",
  {
    variants: {
      variant: {
        default:
          "bg-input group-data-[selected]/switch:bg-primary group-data-[hovered]/switch:bg-input/80 group-data-[selected]/switch:group-data-[hovered]/switch:bg-primary/70",
        // TailAdmin v2.5 switch (Figma node 2499-31600): the track pads the
        // thumb by 1.5px (sm) / 2px (default) and the thumb is a wide pill.
        new: "bg-input group-data-[hovered]/switch:bg-gray-300 group-data-[selected]/switch:bg-primary group-data-[selected]/switch:group-data-[hovered]/switch:bg-primary/70 dark:group-data-[hovered]/switch:bg-input/80"
      },
      size: {
        sm: "h-5 w-9",
        default: "h-6 w-11"
      }
    },
    compoundVariants: [
      { variant: "new", size: "sm", className: "h-5 w-11" },
      { variant: "new", size: "default", className: "h-6 w-13" }
    ],
    defaultVariants: {
      variant: "default",
      size: "sm"
    }
  }
);

const switchThumbVariants = cva(
  "pointer-events-none absolute top-1/2 block -translate-y-1/2 rounded-full shadow-sm transition-transform",
  {
    variants: {
      variant: {
        default:
          "left-0.5 bg-white group-data-[selected]/switch:translate-x-full",
        new: "left-[1.5px] bg-white shadow-[0_1px_3px_rgb(12_17_29/0.05),0_4px_12px_rgb(12_17_29/0.05)] group-data-[selected]/switch:translate-x-[15px]"
      },
      size: {
        sm: "size-4",
        default: "size-5"
      }
    },
    compoundVariants: [
      { variant: "new", size: "sm", className: "h-[17px] w-[26px]" },
      {
        variant: "new",
        size: "default",
        className:
          "left-0.5 h-5 w-[30px] group-data-[selected]/switch:translate-x-[18px]"
      }
    ],
    defaultVariants: {
      variant: "default",
      size: "sm"
    }
  }
);

export type SwitchProps = Omit<SwitchPrimitiveProps, "className"> &
  VariantProps<typeof switchVariants> & {
    className?: string;
  };

export function Switch({
  className,
  variant = "default",
  size = "sm",
  children,
  ...props
}: SwitchProps) {
  return (
    <SwitchPrimitive
      data-slot="switch"
      data-variant={variant}
      data-size={size}
      className={cn(
        "group/switch inline-flex w-fit cursor-pointer items-center gap-2 outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      {composeRenderProps(children, (children, { isSelected }) => (
        <>
          <span
            data-slot="switch-track"
            className={cn(switchVariants({ variant, size }))}
          >
            <span
              data-slot="switch-thumb"
              data-selected={isSelected || undefined}
              className={cn(switchThumbVariants({ variant, size }))}
            />
          </span>
          {children}
        </>
      ))}
    </SwitchPrimitive>
  );
}
