"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  composeRenderProps,
  Radio as RadioPrimitive,
  RadioGroup as RadioGroupPrimitive,
  type RadioGroupProps as RadioGroupPrimitiveProps,
  type RadioProps as RadioPrimitiveProps
} from "react-aria-components";

export const radioGroupItemVariants = cva(
  "grid shrink-0 place-content-center rounded-full border border-input bg-background transition group-data-[hovered]/radio-item:border-primary group-data-[focus-visible]/radio-item:border-ring/50 group-data-[focus-visible]/radio-item:ring-4 group-data-[focus-visible]/radio-item:ring-ring/20 group-data-[invalid]/radio-item:border-destructive group-data-[invalid]/radio-item:ring-4 group-data-[invalid]/radio-item:ring-destructive/20 group-data-[selected]/radio-item:border-primary group-data-[selected]/radio-item:bg-primary dark:bg-input/30 dark:group-data-[selected]/radio-item:bg-primary",
  {
    variants: {
      size: {
        sm: "size-4",
        md: "size-5"
      }
    },
    defaultVariants: {
      size: "sm"
    }
  }
);

const radioDotVariants = cva("rounded-full bg-primary-foreground", {
  variants: {
    size: {
      sm: "size-1.5",
      md: "size-[7.5px]"
    }
  },
  defaultVariants: {
    size: "sm"
  }
});

export type RadioGroupProps = Omit<RadioGroupPrimitiveProps, "className"> & {
  className?: string;
};

export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn(
        "group/radio-group flex flex-col gap-3 outline-none data-[disabled]:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export type RadioGroupItemProps = Omit<RadioPrimitiveProps, "className"> &
  VariantProps<typeof radioGroupItemVariants> & {
    className?: string;
  };

export function RadioGroupItem({
  className,
  size = "sm",
  children,
  ...props
}: RadioGroupItemProps) {
  return (
    <RadioPrimitive
      data-slot="radio-group-item"
      data-size={size}
      className={cn(
        "group/radio-item inline-flex w-fit cursor-pointer items-center gap-3 outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:pointer-events-none",
        className
      )}
      {...props}
    >
      {composeRenderProps(children, (children, { isSelected }) => (
        <>
          <span
            data-slot="radio-group-indicator"
            className={radioGroupItemVariants({ size })}
          >
            {isSelected ? (
              <span className={radioDotVariants({ size })} />
            ) : null}
          </span>
          {children}
        </>
      ))}
    </RadioPrimitive>
  );
}
