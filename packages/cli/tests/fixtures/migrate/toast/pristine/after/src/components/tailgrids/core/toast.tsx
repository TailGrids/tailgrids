"use client";

import { cn } from "@/utils/cn";
import {
  CheckCircle1,
  Close,
  Envelope1,
  InfoCircle,
  XmarkCircle
} from "@tailgrids/icons";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Toaster as Sonner,
  type ToasterProps
} from "sonner";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
  type AvatarStatus
} from "./avatar";
import { Button } from "./button";

const iconWrapperStyle = cva(
  "grid size-9 place-items-center rounded-md [&>svg]:size-6 [&>svg]:text-current",
  {
    variants: {
      variant: {
        success: "bg-success/10 text-success",
        error: "bg-destructive/10 text-destructive",
        info: "bg-info/10 text-info",
        warning: "bg-warning/10 text-warning",
        default: "bg-primary/10 text-primary"
      }
    }
  }
);

type MessageType =
  | string
  | {
      title: string;
      description: string;
    };

type PropsType = VariantProps<typeof iconWrapperStyle> & {
  undoAction?: () => void;
  message: MessageType;
  children?: React.ReactNode;
  hideIcon?: boolean;
  icon?: React.ReactNode;
};

export function Toast({
  variant = "default",
  undoAction,
  message,
  children,
  hideIcon,
  icon
}: PropsType) {
  return (
    <div
      data-slot="toast"
      className={cn(
        "flex max-w-112.5 min-w-96.25 items-center gap-3 rounded-lg border border-border bg-popover p-3 shadow-sm",
        typeof message === "object" && "relative items-start",
        hideIcon && "py-2"
      )}
    >
      {!hideIcon && (
        <div className={iconWrapperStyle({ variant })}>
          {icon || getIcon(variant)}
        </div>
      )}

      <div
        className={cn({
          "contents ": typeof message === "string",
          "ml-1": typeof message === "object" && hideIcon
        })}
      >
        {typeof message === "object" && (
          <h4 className="mb-1.5 text-lg font-semibold text-title">
            {message.title}
          </h4>
        )}

        <p
          className={cn({
            "text-base font-medium text-title": typeof message === "string",
            "text-sm text-muted-foreground": typeof message === "object",
            "ml-1": typeof message === "string" && hideIcon
          })}
        >
          {typeof message === "string" ? message : message.description}
        </p>

        {typeof message === "string" && undoAction && (
          <button
            type="button"
            className="ml-auto text-sm font-medium text-primary underline-offset-4 transition-colors hover:text-primary/70 hover:underline"
            onClick={undoAction}
          >
            Undo
          </button>
        )}

        {children}

        <Button
          variant="ghost"
          size="icon-xs"
          className={cn({
            "ml-auto": !undoAction,
            "absolute top-1 right-1": typeof message === "object"
          })}
        >
          <span className="sr-only">Dismiss Toast</span>
          <Close />
        </Button>
      </div>
    </div>
  );
}

type AvatarToastProps = {
  name: string;
  description: string;
  image?: string;
  status: AvatarStatus;
  time: string;
};

export function AvatarToast({
  name,
  description,
  image,
  status,
  time
}: AvatarToastProps) {
  return (
    <div
      data-slot="avatar-toast"
      className="relative flex min-w-89.5 items-start gap-4 rounded-lg border border-border bg-popover p-5 shadow-sm"
    >
      <Avatar size="lg">
        <AvatarImage src={image} alt={`Image of ${name}`} />
        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        <AvatarBadge status={status} size="lg" />
      </Avatar>

      <div>
        <h4 className="text-sm font-semibold text-title">{name}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>

        <p className="mt-2 text-xs text-primary">{time}</p>
      </div>

      <Button variant="ghost" size="icon-xs" className="absolute top-1 right-1">
        <span className="sr-only">Dismiss Toast</span>
        <Close />
      </Button>
    </div>
  );
}

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:border-border group-[.toaster]:bg-popover group-[.toaster]:text-popover-foreground group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      }}
      {...props}
    />
  );
}

function getIcon(variant: PropsType["variant"]) {
  switch (variant) {
    case "success":
      return <CheckCircle1 />;
    case "error":
      return <XmarkCircle />;
    case "warning":
      return <InfoCircle />;
    case "info":
      return <InfoCircle />;
    case "default":
      return <Envelope1 />;
  }
}
