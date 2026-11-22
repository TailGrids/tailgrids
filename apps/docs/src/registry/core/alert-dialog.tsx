"use client";

import { cn } from "@/utils/cn";
import type { ComponentProps, ReactNode } from "react";
import {
  Dialog as AlertDialogPrimitive,
  DialogTrigger as AlertDialogTriggerPrimitive,
  Heading,
  Modal as ModalPrimitive,
  ModalOverlay as ModalOverlayPrimitive,
  Text,
  type DialogProps as AlertDialogPrimitiveProps,
  type DialogTriggerProps as AlertDialogTriggerPrimitiveProps,
  type ModalOverlayProps as ModalOverlayPrimitiveProps
} from "react-aria-components";
import { Button, type ButtonProps } from "./button";

export interface AlertDialogTriggerProps
  extends AlertDialogTriggerPrimitiveProps {}

export function AlertDialogTrigger({ ...props }: AlertDialogTriggerProps) {
  return (
    <AlertDialogTriggerPrimitive
      data-slot="alert-dialog-trigger"
      {...props}
    />
  );
}

export interface AlertDialogOverlayProps
  extends
    Omit<ModalOverlayPrimitiveProps, "className" | "children"> {
  className?: string;
  children: ReactNode;
}

export function AlertDialogOverlay({
  className,
  children,
  ...props
}: AlertDialogOverlayProps) {
  return (
    <ModalOverlayPrimitive
      data-slot="alert-dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-200",
        className
      )}
      {...props}
    >
      {children}
    </ModalOverlayPrimitive>
  );
}

export interface AlertDialogProps
  extends
    Omit<ModalOverlayPrimitiveProps, "className" | "children" | "role"> {
  className?: string;
  children: AlertDialogPrimitiveProps["children"];
}

export function AlertDialog({
  className,
  children,
  isDismissable = false,
  isKeyboardDismissDisabled = true,
  ...props
}: AlertDialogProps) {
  return (
    <AlertDialogOverlay
      isDismissable={isDismissable}
      isKeyboardDismissDisabled={isKeyboardDismissDisabled}
      {...props}
    >
      <ModalPrimitive
        data-slot="alert-dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex w-full max-w-140 max-sm:max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-xl border border-border bg-popover p-6 text-popover-foreground shadow-lg outline-none",
          className
        )}
      >
        <AlertDialogPrimitive
          data-slot="alert-dialog"
          role="alertdialog"
          className="flex flex-col gap-4 outline-none"
        >
          {children}
        </AlertDialogPrimitive>
      </ModalPrimitive>
    </AlertDialogOverlay>
  );
}

export interface AlertDialogContentProps
  extends AlertDialogProps {}

export function AlertDialogContent(props: AlertDialogContentProps) {
  return <AlertDialog {...props} />;
}

export interface AlertDialogHeaderProps extends ComponentProps<"div"> {}

export function AlertDialogHeader({
  className,
  ...props
}: AlertDialogHeaderProps) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn("flex flex-col gap-1.5 text-left", className)}
      {...props}
    />
  );
}

export interface AlertDialogMediaProps extends ComponentProps<"div"> {}

export function AlertDialogMedia({
  className,
  ...props
}: AlertDialogMediaProps) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(
        "mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted [&>svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  );
}

export interface AlertDialogTitleProps extends Omit<
  ComponentProps<typeof Heading>,
  "slot"
> {}

export function AlertDialogTitle({
  className,
  ...props
}: AlertDialogTitleProps) {
  return (
    <Heading
      slot="title"
      data-slot="alert-dialog-title"
      className={cn("text-lg leading-none font-semibold text-title", className)}
      {...props}
    />
  );
}

export interface AlertDialogDescriptionProps extends Omit<
  ComponentProps<typeof Text>,
  "slot"
> {}

export function AlertDialogDescription({
  className,
  ...props
}: AlertDialogDescriptionProps) {
  return (
    <Text
      slot="description"
      data-slot="alert-dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface AlertDialogFooterProps extends ComponentProps<"div"> {}

export function AlertDialogFooter({
  className,
  ...props
}: AlertDialogFooterProps) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  );
}

export interface AlertDialogActionProps extends Omit<ButtonProps, "slot"> {}

export function AlertDialogAction({
  className,
  ...props
}: AlertDialogActionProps) {
  return (
    <Button
      slot="close"
      data-slot="alert-dialog-action"
      className={cn(className)}
      {...props}
    />
  );
}

export interface AlertDialogCancelProps extends Omit<ButtonProps, "slot"> {}

export function AlertDialogCancel({
  className,
  appearance = "outline",
  ...props
}: AlertDialogCancelProps) {
  return (
    <Button
      slot="close"
      data-slot="alert-dialog-cancel"
      appearance={appearance}
      className={cn(className)}
      {...props}
    />
  );
}
