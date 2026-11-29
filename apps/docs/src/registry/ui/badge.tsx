import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

export const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded-full font-medium whitespace-nowrap [&>svg]:size-3 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary/10 text-primary dark:bg-primary/15 [&>svg]:text-primary",
        secondary:
          "bg-muted text-foreground [&>svg]:text-muted-foreground",
        destructive:
          "bg-destructive/10 text-destructive dark:bg-destructive/15 [&>svg]:text-destructive",
        success:
          "bg-success/10 text-success dark:bg-success/15 [&>svg]:text-success",
        warning:
          "bg-warning/10 text-warning dark:bg-warning/15 [&>svg]:text-warning",
        outline: "border border-border text-foreground",
        ghost: "text-muted-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        sm: "py-0.5 text-xs",
        md: "py-0.5 text-sm",
        lg: "py-1 text-sm"
      },
      leadingIcon: { true: "", false: "" },
      trailingIcon: { true: "", false: "" }
    },
    compoundVariants: [
      {
        leadingIcon: true,
        trailingIcon: true,
        size: "sm",
        className: "px-1.5"
      },
      {
        leadingIcon: true,
        trailingIcon: true,
        size: "md",
        className: "px-2"
      },
      {
        leadingIcon: true,
        trailingIcon: true,
        size: "lg",
        className: "px-2.5"
      },
      {
        leadingIcon: false,
        trailingIcon: false,
        size: "sm",
        className: "px-2"
      },
      {
        leadingIcon: false,
        trailingIcon: false,
        size: "md",
        className: "px-2.5"
      },
      {
        leadingIcon: false,
        trailingIcon: false,
        size: "lg",
        className: "px-3"
      },
      {
        leadingIcon: true,
        trailingIcon: false,
        size: "sm",
        className: "pr-2 pl-1.5"
      },
      {
        leadingIcon: true,
        trailingIcon: false,
        size: "md",
        className: "pr-2.5 pl-2"
      },
      {
        leadingIcon: true,
        trailingIcon: false,
        size: "lg",
        className: "pr-3 pl-2.5"
      },
      {
        leadingIcon: false,
        trailingIcon: true,
        size: "sm",
        className: "pr-1.5 pl-2"
      },
      {
        leadingIcon: false,
        trailingIcon: true,
        size: "md",
        className: "pr-2 pl-2.5"
      },
      {
        leadingIcon: false,
        trailingIcon: true,
        size: "lg",
        className: "pr-2.5 pl-3"
      }
    ],
    defaultVariants: {
      variant: "default",
      size: "sm",
      leadingIcon: false,
      trailingIcon: false
    }
  }
);

export type BadgeProps = ComponentProps<"span"> &
  Omit<VariantProps<typeof badgeVariants>, "leadingIcon" | "trailingIcon"> & {
    leadingIcon?: React.ReactNode;
    trailingIcon?: React.ReactNode;
  };

export function Badge({
  variant,
  size,
  className,
  leadingIcon,
  trailingIcon,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant ?? "default"}
      data-size={size ?? "sm"}
      className={cn(
        badgeVariants({
          variant,
          size,
          leadingIcon: Boolean(leadingIcon),
          trailingIcon: Boolean(trailingIcon)
        }),
        className
      )}
      {...props}
    >
      {leadingIcon}
      {children}
      {trailingIcon}
    </span>
  );
}
