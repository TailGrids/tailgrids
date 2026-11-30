"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Button as ButtonPrimitive,
  Link as LinkPrimitive,
  type ButtonProps as ButtonPrimitiveProps,
  type LinkProps as LinkPrimitiveProps
} from "react-aria-components";

export const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/70 focus-visible:ring-ring/20",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/70 focus-visible:ring-border",
        success:
          "bg-success text-success-foreground hover:bg-success/70 focus-visible:ring-success/20",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/70 focus-visible:ring-destructive/20",
        ghost:
          "text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring/20",
        link: "rounded-sm p-0 text-primary underline-offset-4 hover:text-primary/70 hover:underline focus-visible:ring-ring/20"
      },
      appearance: {
        default: "",
        outline: "inset-ring-1"
      },
      size: {
        xs: "px-3.5 py-2.5 text-xs has-[>svg:first-child]:ps-2.5 has-[>svg:last-child]:pe-2.5 [&_svg:not([class*='size-'])]:size-5",
        sm: "px-3.5 py-2.5 text-sm has-[>svg:first-child]:ps-2.5 has-[>svg:last-child]:pe-2.5 [&_svg:not([class*='size-'])]:size-5",
        default:
          "px-4 py-2.5 text-base has-[>svg:first-child]:ps-3 has-[>svg:last-child]:pe-3 [&_svg:not([class*='size-'])]:size-6",
        lg: "px-5 py-3 text-base has-[>svg:first-child]:ps-4 has-[>svg:last-child]:pe-4 [&_svg:not([class*='size-'])]:size-6",
        icon: "size-11 text-base [&_svg:not([class*='size-'])]:size-6",
        "icon-xs": "size-8 text-xs [&_svg:not([class*='size-'])]:size-5",
        "icon-sm": "size-10 text-sm [&_svg:not([class*='size-'])]:size-5",
        "icon-lg": "size-12 text-base [&_svg:not([class*='size-'])]:size-6"
      }
    },
    compoundVariants: [
      {
        variant: "default",
        appearance: "outline",
        className:
          "bg-background text-title inset-ring-border hover:bg-accent hover:text-accent-foreground focus-visible:ring-border dark:bg-input/30"
      },
      {
        variant: "secondary",
        appearance: "outline",
        className:
          "bg-transparent text-secondary-foreground inset-ring-border hover:bg-secondary"
      },
      {
        variant: "success",
        appearance: "outline",
        className:
          "bg-success/10 text-success/70 inset-ring-success hover:bg-success/30 hover:inset-ring-success/70 dark:bg-success/15"
      },
      {
        variant: "destructive",
        appearance: "outline",
        className:
          "bg-destructive/10 text-destructive/70 inset-ring-destructive hover:bg-destructive/30 hover:inset-ring-destructive/70 dark:bg-destructive/15"
      },
      {
        variant: "link",
        size: ["xs", "sm", "default", "lg"],
        className: "p-0 has-[>svg:first-child]:ps-0 has-[>svg:last-child]:pe-0"
      }
    ],
    defaultVariants: {
      variant: "default",
      appearance: "default",
      size: "default"
    }
  }
);

export type ButtonProps = Omit<ButtonPrimitiveProps, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

export function Button({
  className,
  variant = "default",
  appearance = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-appearance={appearance}
      data-size={size}
      className={cn(buttonVariants({ variant, appearance, size }), className)}
      {...props}
    />
  );
}

export type LinkButtonProps = Omit<LinkPrimitiveProps, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

export function LinkButton({
  className,
  variant = "default",
  appearance = "default",
  size = "default",
  ...props
}: LinkButtonProps) {
  return (
    <LinkPrimitive
      data-slot="button"
      data-variant={variant}
      data-appearance={appearance}
      data-size={size}
      className={cn(buttonVariants({ variant, appearance, size }), className)}
      {...props}
    />
  );
}
