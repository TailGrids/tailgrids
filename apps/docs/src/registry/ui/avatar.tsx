"use client";

import { cn } from "@/utils/cn";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import * as React from "react";

export type AvatarSize = "default" | "sm" | "lg" | "xs" | "xl" | "xxl";
export type AvatarStatus = "online" | "offline" | "busy";

const sizeClasses: Record<AvatarSize, string> = {
  xs: "size-6",
  sm: "size-8",
  default: "size-10",
  lg: "size-12",
  xl: "size-14",
  xxl: "size-16"
};

const fontWeightClasses: Record<AvatarSize, string> = {
  xs: "font-medium",
  sm: "font-medium",
  default: "font-semibold",
  lg: "font-semibold",
  xl: "font-semibold",
  xxl: "font-semibold"
};

const badgeSizeClasses: Record<AvatarSize, string> = {
  xs: "size-1.5",
  sm: "size-2",
  default: "size-2.5",
  lg: "size-3",
  xl: "size-3.5",
  xxl: "size-4"
};

const statusClasses: Record<AvatarStatus, string> = {
  online: "bg-success",
  offline: "bg-destructive",
  busy: "bg-warning"
};

export interface AvatarProps extends AvatarPrimitive.Root.Props {
  size?: AvatarSize;
}

export function Avatar({
  className,
  size = "default",
  children,
  ...props
}: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex shrink-0 rounded-full select-none",
        sizeClasses[size],
        fontWeightClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </AvatarPrimitive.Root>
  );
}

export interface AvatarImageProps extends AvatarPrimitive.Image.Props {}

export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "flex size-full aspect-square items-center rounded-full object-cover",
        className
      )}
      {...props}
    />
  );
}

export interface AvatarFallbackProps extends AvatarPrimitive.Fallback.Props {}

export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "absolute inset-0 flex items-center justify-center rounded-full bg-primary/10 text-primary uppercase dark:bg-primary/15",
        className
      )}
      {...props}
    />
  );
}

export interface AvatarBadgeProps extends React.ComponentProps<"span"> {
  status?: AvatarStatus;
  size?: AvatarSize;
  live?: boolean;
  ping?: boolean;
}

export function AvatarBadge({
  className,
  status = "online",
  size = "default",
  live = false,
  ping = false,
  ...props
}: AvatarBadgeProps) {
  return (
    <span
      data-slot="avatar-badge"
      aria-label={status}
      aria-live={live ? "polite" : undefined}
      data-status={status}
      className={cn(
        "absolute right-0 bottom-0.5 z-10 inline-flex items-center justify-center rounded-full text-white ring-[1.5px] ring-background select-none",
        badgeSizeClasses[size],
        statusClasses[status],
        className
      )}
      {...props}
    >
      {ping && (
        <span
          className={cn(
            "absolute inset-0 -z-1 animate-ping rounded-full opacity-75",
            statusClasses[status]
          )}
        />
      )}
    </span>
  );
}

export function AvatarGroup({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      role="group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-[1.5px] *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function AvatarGroupCount({
  className,
  size = "default",
  children,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div"> & { size?: "xs" | "sm" | "default" }) {
  const computedLabel =
    ariaLabel ??
    (typeof children === "string" ? `${children} more` : undefined);

  return (
    <div
      data-slot="avatar-group-count"
      data-size={size}
      aria-label={computedLabel}
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary ring-[1.5px] ring-background dark:bg-primary/15",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
