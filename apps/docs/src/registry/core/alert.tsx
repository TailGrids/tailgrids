"use client";

import { cn } from "@/utils/cn";
import {
  CheckCircle1,
  InfoCircle,
  InfoTriangle,
  Xmark
} from "@tailgrids/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { createContext, use } from "react";
import { Heading, type HeadingProps } from "react-aria-components";

const AlertContext = createContext<{ variant: AlertVariant }>({
  variant: "default"
});

export const alertVariants = cva(
  "group/alert relative flex w-full max-w-4xl items-start gap-3 rounded-lg border px-5 py-4 text-sm text-left has-data-[slot=alert-action]:pr-14",
  {
    variants: {
      variant: {
        default: "border-border bg-muted/50",
        success: "border-success/30 bg-success/10 dark:bg-success/15",
        warning: "border-warning/30 bg-warning/10 dark:bg-warning/15",
        destructive:
          "border-destructive/30 bg-destructive/10 dark:bg-destructive/15",
        info: "border-info/30 bg-info/10 dark:bg-info/15"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export type AlertVariant = NonNullable<
  VariantProps<typeof alertVariants>["variant"]
>;

export interface AlertProps extends React.ComponentProps<"div"> {
  variant?: AlertVariant;
}

export function Alert({
  className,
  variant = "default",
  children,
  ...props
}: AlertProps) {
  return (
    <AlertContext.Provider value={{ variant }}>
      <div
        data-slot="alert"
        data-variant={variant}
        role="alert"
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        {children}
      </div>
    </AlertContext.Provider>
  );
}

const indicatorVariants = cva(
  "flex size-7 shrink-0 items-center justify-center rounded-lg [&>svg]:size-4",
  {
    variants: {
      variant: {
        default: "bg-muted-foreground text-primary-foreground",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        info: "bg-info text-info-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export interface AlertIndicatorProps extends React.ComponentProps<"span"> {}

export function AlertIndicator({
  className,
  children,
  ...props
}: AlertIndicatorProps) {
  const { variant } = use(AlertContext);

  const loadIcon = () => {
    switch (variant) {
      case "success":
        return <CheckCircle1 aria-hidden="true" focusable="false" />;
      case "warning":
        return <InfoTriangle aria-hidden="true" focusable="false" />;
      case "destructive":
        return <Xmark aria-hidden="true" focusable="false" />;
      case "info":
      default:
        return <InfoCircle aria-hidden="true" focusable="false" />;
    }
  };

  return (
    <span
      data-slot="alert-indicator"
      data-variant={variant}
      aria-hidden="true"
      role="presentation"
      className={cn(indicatorVariants({ variant }), className)}
      {...props}
    >
      {children ?? loadIcon()}
    </span>
  );
}

export interface AlertContentProps extends React.ComponentProps<"div"> {}

export function AlertContent({ className, ...props }: AlertContentProps) {
  return (
    <div
      data-slot="alert-content"
      className={cn("flex flex-1 flex-col items-start gap-1", className)}
      {...props}
    />
  );
}

const titleVariants = cva("font-semibold leading-6 tracking-[-0.2px]", {
  variants: {
    variant: {
      default: "text-title",
      success: "text-success",
      warning: "text-warning",
      destructive: "text-destructive",
      info: "text-info"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});

export interface AlertTitleProps extends HeadingProps {}

export function AlertTitle({
  className,
  children,
  level = 4,
  ...props
}: AlertTitleProps) {
  const { variant } = use(AlertContext);

  return (
    <Heading
      data-slot="alert-title"
      data-variant={variant}
      level={level}
      className={cn(titleVariants({ variant }), className)}
      {...props}
    >
      {children}
    </Heading>
  );
}

export interface AlertDescriptionProps extends React.ComponentProps<"div"> {}

export function AlertDescription({
  className,
  children,
  ...props
}: AlertDescriptionProps) {
  return (
    <div
      data-slot="alert-description"
      className={cn("text-sm leading-5 tracking-[-0.2px] text-muted-foreground", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export interface AlertActionProps extends React.ComponentProps<"div"> {}

export function AlertAction({ className, ...props }: AlertActionProps) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-4 right-5", className)}
      {...props}
    />
  );
}
