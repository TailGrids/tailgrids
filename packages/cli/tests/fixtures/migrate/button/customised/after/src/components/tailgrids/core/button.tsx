"use client";

import { cn } from "@/utils/cn";
import { cva, VariantProps } from "class-variance-authority";
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps
} from "react-aria-components";

export const buttonStyles = cva(
  "flex items-center justify-center gap-3 rounded-lg font-medium shadow-lg transition focus:ring-3 disabled:pointer-events-none [&>svg]:text-current outline-none",
  {
    variants: {
      variant: {
        primary: "",
        danger: "",
        success: "",
        ghost: ""
      },
      appearance: {
        fill: "",
        outline: ""
      },
      iconOnly: {
        true: "",
        false: ""
      },
      size: {
        xs: "text-xs [&>svg]:size-5",
        sm: "text-sm [&>svg]:size-5",
        md: "[&>svg]:size-6",
        lg: "[&>svg]:size-6"
      }
    },
    compoundVariants: [
      {
        variant: ["primary", "danger", "success"],
        appearance: "fill",
        className:
          "text-primary-foreground disabled:opacity-50"
      },
      {
        variant: ["primary", "danger", "success"],
        appearance: "outline",
        // Disabled styles
        className:
          "disabled:opacity-50 border"
      },
      {
        variant: "primary",
        appearance: "fill",
        className:
          "focus:ring-ring/20 bg-primary hover:bg-primary/70 text-primary-foreground"
      },
      {
        variant: "primary",
        appearance: "outline",
        className:
          "border-input bg-background text-title hover:bg-accent hover:text-accent-foreground focus:ring-border"
      },
      {
        variant: "danger",
        appearance: "fill",
        className:
          "bg-destructive hover:bg-destructive/70 focus:ring-destructive/20 text-destructive-foreground"
      },
      {
        variant: "danger",
        appearance: "outline",
        className:
          "border-destructive bg-destructive/10 dark:bg-destructive/15 text-destructive/70 hover:bg-destructive/30 hover:text-destructive/70 focus:ring-destructive/20"
      },
      {
        variant: "success",
        appearance: "fill",
        className:
          "bg-success hover:bg-success/70 focus:ring-success/20 text-success-foreground"
      },
      {
        variant: "success",
        appearance: "outline",
        className:
          "border-success bg-success/10 dark:bg-success/15 text-success/70 hover:bg-success/30 focus:ring-success/20"
      },
      {
        variant: "ghost",
        className:
          "focus:ring-ring/20 text-muted-foreground hover:bg-accent hover:text-accent-foreground focus:ring-2"
      },
      {
        iconOnly: true,
        size: "xs",
        className: "size-8"
      },
      {
        iconOnly: true,
        size: "sm",
        className: "size-10"
      },
      {
        iconOnly: false,
        size: ["xs", "sm"],
        className: "px-3.5"
      },
      {
        iconOnly: true,
        size: "md",
        className: "size-11"
      },
      {
        iconOnly: false,
        size: "md",
        className: "px-4"
      },
      {
        iconOnly: true,
        size: "lg",
        className: "size-12"
      },
      {
        iconOnly: false,
        size: "lg",
        className: "px-5"
      },
      {
        iconOnly: false,
        className: "py-2.5"
      }
    ],
    defaultVariants: {
      variant: "primary",
      appearance: "fill",
      iconOnly: false,
      size: "md"
    }
  }
);

export interface ButtonProps
  extends
    Omit<AriaButtonProps, "isDisabled" | "isPending">,
    VariantProps<typeof buttonStyles> {
  disabled?: boolean;
  pending?: boolean;
  readOnly?: boolean;
}

export function Button({
  variant,
  appearance,
  iconOnly,
  size,
  children,
  className,
  disabled,
  pending,
  ...props
}: ButtonProps) {
  return (
    <AriaButton
      className={cn(
        buttonStyles({
          variant,
          appearance,
          iconOnly,
          size
        }),
        className
      )}
      isDisabled={disabled}
      isPending={pending}
      {...props}
    >
      {children}
    </AriaButton>
  );
}
