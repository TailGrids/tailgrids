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
import { Heading, HeadingProps } from "react-aria-components";

const AlertContext = createContext<{ status: AlertStatus }>({
  status: "default"
});

// Alert

const alertStyles = cva(
  "relative w-full flex items-start gap-3 max-w-4xl rounded-lg border px-5 py-4",
  {
    variants: {
      status: {
        default: "border-border bg-muted/50",
        success: "border-success/30 bg-success/10 dark:bg-success/15",
        warning: "border-warning/30 bg-warning/10 dark:bg-warning/15",
        error: "border-destructive/30 bg-destructive/10 dark:bg-destructive/15",
        info: "border-info/30 bg-info/10 dark:bg-info/15"
      }
    },
    defaultVariants: {
      status: "default"
    }
  }
);

export type AlertStatus = NonNullable<
  VariantProps<typeof alertStyles>["status"]
>;

export interface AlertProps extends React.ComponentProps<"div"> {
  status?: AlertStatus;
}

export function Alert({
  className,
  status = "default",
  children,
  ...props
}: AlertProps) {
  return (
    <AlertContext.Provider value={{ status }}>
      <div
        data-slot="alert"
        data-status={status}
        role="alert"
        className={cn(alertStyles({ status }), className)}
        {...props}
      >
        {children}
      </div>
    </AlertContext.Provider>
  );
}

Alert.displayName = "Alert";

// Alert Indicator

const indicatorStyles = cva(
  "flex size-7 items-center justify-center rounded-lg [&>svg]:size-4 text-primary-foreground",
  {
    variants: {
      status: {
        default: "bg-muted-foreground",
        success: "bg-success",
        warning: "bg-warning",
        error: "bg-destructive",
        info: "bg-info"
      }
    },
    defaultVariants: {
      status: "default"
    }
  }
);

export interface AlertIndicatorProps extends React.ComponentProps<"span"> {}

export function AlertIndicator({
  className,
  children,
  ...props
}: AlertIndicatorProps) {
  const { status } = use(AlertContext);

  const loadIcon = () => {
    switch (status) {
      case "success":
        return <CheckCircle1 aria-hidden="true" focusable="false" />;
      case "warning":
        return <InfoTriangle aria-hidden="true" focusable="false" />;
      case "error":
        return <Xmark aria-hidden="true" focusable="false" />;
      case "info":
      default:
        return <InfoCircle aria-hidden="true" focusable="false" />;
    }
  };

  return (
    <span
      data-slot="alert-indicator"
      data-status={status}
      aria-hidden="true"
      role="presentation"
      className={cn(indicatorStyles({ status }), className)}
      {...props}
    >
      {children ?? loadIcon()}
    </span>
  );
}

AlertIndicator.displayName = "AlertIndicator";

// Alert Content

export interface AlertContentProps extends React.ComponentProps<"div"> {}

export function AlertContent({ className, ...props }: AlertContentProps) {
  return (
    <div
      data-slot="alert-content"
      className={cn("flex-1 flex flex-col items-start gap-1", className)}
      {...props}
    />
  );
}

AlertContent.displayName = "AlertContent";

// Alert Title

const titleStyles = cva("font-semibold leading-6 tracking-[-0.2px]", {
  variants: {
    status: {
      default: "text-title",
      success: "text-success",
      warning: "text-warning",
      error: "text-destructive",
      info: "text-info"
    }
  },
  defaultVariants: {
    status: "default"
  }
});

export interface AlertTitleProps extends HeadingProps {}

export function AlertTitle({
  className,
  children,
  level = 4,
  ...props
}: AlertTitleProps) {
  const { status } = use(AlertContext);

  return (
    <Heading
      data-slot="alert-title"
      data-status={status}
      level={level}
      className={cn(titleStyles({ status }), className)}
      {...props}
    >
      {children}
    </Heading>
  );
}

AlertTitle.displayName = "AlertTitle";

// Alert Description

export interface AlertDescriptionProps extends React.ComponentProps<"div"> {}

export function AlertDescription({
  className,
  children,
  ...props
}: AlertDescriptionProps) {
  const { status } = use(AlertContext);

  return (
    <div
      data-slot="alert-description"
      data-status={status}
      className={cn(
        "text-sm leading-5 tracking-[-0.2px] text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

AlertDescription.displayName = "AlertDescription";

export const localExtension = "customised";
