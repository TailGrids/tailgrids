import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const badgeStyles = cva(
  "inline-flex items-center gap-2 rounded-full font-medium [&>svg]:size-3",
  {
    variants: {
      size: {
        sm: "py-0.5 text-xs",
        md: "py-0.5 text-sm",
        lg: "py-1 text-sm"
      },
      prefixIcon: { true: "", false: "" },
      suffixIcon: { true: "", false: "" },
      color: {
        gray: "bg-muted text-foreground [&>svg]:text-muted-foreground",
        primary:
          "bg-primary/10 dark:bg-primary/15 text-primary [&>svg]:text-primary",
        error:
          "bg-destructive/10 dark:bg-destructive/15 text-destructive [&>svg]:text-destructive",
        warning:
          "bg-warning/10 dark:bg-warning/15 text-warning [&>svg]:text-warning",
        success:
          "bg-success/10 dark:bg-success/15 text-success [&>svg]:text-success",
        cyan: "bg-cyan-50 dark:bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 [&>svg]:text-cyan-500 [&>svg]:dark:text-cyan-400",
        sky: "bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-400 [&>svg]:text-sky-500 [&>svg]:dark:text-sky-400",
        blue: "bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-400 [&>svg]:text-blue-500 [&>svg]:dark:text-blue-400",
        violet:
          "bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-400 [&>svg]:text-violet-500 [&>svg]:dark:text-violet-400",
        purple:
          "bg-purple-50 dark:bg-purple-500/15 text-purple-700 dark:text-purple-400 [&>svg]:text-purple-500 [&>svg]:dark:text-purple-400",
        pink: "bg-pink-50 dark:bg-pink-500/15 text-pink-700 dark:text-pink-400 [&>svg]:text-pink-500 [&>svg]:dark:text-pink-400",
        rose: "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-400 [&>svg]:text-rose-500 [&>svg]:dark:text-rose-400",
        orange:
          "bg-orange-50 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400 [&>svg]:text-orange-500 [&>svg]:dark:text-orange-400"
      }
    },
    compoundVariants: [
      {
        prefixIcon: true,
        suffixIcon: true,
        size: "sm",
        className: "px-1.5"
      },
      {
        prefixIcon: true,
        suffixIcon: true,
        size: "md",
        className: "px-2"
      },
      {
        prefixIcon: true,
        suffixIcon: true,
        size: "lg",
        className: "px-2.5"
      },
      {
        prefixIcon: false,
        suffixIcon: false,
        size: "sm",
        className: "px-2"
      },
      {
        prefixIcon: false,
        suffixIcon: false,
        size: "md",
        className: "px-2.5"
      },
      {
        prefixIcon: false,
        suffixIcon: false,
        size: "lg",
        className: "px-3"
      },
      {
        prefixIcon: true,
        suffixIcon: false,
        size: "sm",
        className: "pr-2 pl-1.5"
      },
      {
        prefixIcon: true,
        suffixIcon: false,
        size: "md",
        className: "pr-2.5 pl-2"
      },
      {
        prefixIcon: true,
        suffixIcon: false,
        size: "lg",
        className: "pr-3 pl-2.5"
      },
      {
        prefixIcon: false,
        suffixIcon: true,
        size: "sm",
        className: "pr-1.5 pl-2"
      },
      {
        prefixIcon: false,
        suffixIcon: true,
        size: "md",
        className: "pr-2 pl-2.5"
      },
      {
        prefixIcon: false,
        suffixIcon: true,
        size: "lg",
        className: "pr-2.5 pl-3"
      }
    ],
    defaultVariants: {
      size: "sm",
      color: "primary"
    }
  }
);

type PropsType = ComponentProps<"span"> &
  Omit<VariantProps<typeof badgeStyles>, "prefixIcon" | "suffixIcon"> & {
    prefixIcon?: React.ReactNode;
    suffixIcon?: React.ReactNode;
  };

export function Badge({
  color,
  size,
  className,
  prefixIcon,
  suffixIcon,
  children,
  ...props
}: PropsType) {
  return (
    <span
      className={cn(
        badgeStyles({
          color,
          size,
          prefixIcon: Boolean(prefixIcon),
          suffixIcon: Boolean(suffixIcon)
        }),
        className
      )}
      {...props}
    >
      {prefixIcon}
      {children}
      {suffixIcon}
    </span>
  );
}

export const localExtension = "customised";
