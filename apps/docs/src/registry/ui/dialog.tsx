"use client";

import { cn } from "@/utils/cn";
import { Close } from "@tailgrids/icons";
import type { ComponentProps, ReactNode } from "react";
import {
  Button as AriaButton,
  Dialog as DialogPrimitive,
  DialogTrigger as DialogTriggerPrimitive,
  Heading,
  Modal as ModalPrimitive,
  ModalOverlay as ModalOverlayPrimitive,
  Text,
  type DialogProps as DialogPrimitiveProps,
  type DialogTriggerProps as DialogTriggerPrimitiveProps,
  type ModalOverlayProps as ModalOverlayPrimitiveProps
} from "react-aria-components";
import { Button, type ButtonProps } from "./button";

export interface DialogTriggerProps extends DialogTriggerPrimitiveProps {}

export function DialogTrigger({ ...props }: DialogTriggerProps) {
  return <DialogTriggerPrimitive data-slot="dialog-trigger" {...props} />;
}

export interface DialogOverlayProps
  extends
    Omit<ModalOverlayPrimitiveProps, "className" | "children"> {
  className?: string;
  children: ReactNode;
}

export function DialogOverlay({
  className,
  children,
  ...props
}: DialogOverlayProps) {
  return (
    <ModalOverlayPrimitive
      data-slot="dialog-overlay"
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

export interface DialogProps
  extends
    Omit<ModalOverlayPrimitiveProps, "className" | "children"> {
  className?: string;
  children: DialogPrimitiveProps["children"];
  showCloseButton?: boolean;
}

export function Dialog({
  className,
  children,
  showCloseButton = true,
  isDismissable = true,
  ...props
}: DialogProps) {
  return (
    <DialogOverlay isDismissable={isDismissable} {...props}>
      <ModalPrimitive
        data-slot="dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex w-full max-w-140 max-sm:max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-xl border border-border bg-popover p-6 text-popover-foreground shadow-lg outline-none",
          className
        )}
      >
        <DialogPrimitive
          data-slot="dialog"
          className="flex flex-col gap-4 outline-none"
        >
          {({ close }) => (
            <>
              {typeof children === "function" ? children({ close }) : children}
              {showCloseButton && (
                <AriaButton
                  slot="close"
                  aria-label="Close"
                  data-slot="dialog-close"
                  className="absolute top-4 right-4 flex size-7 items-center justify-center rounded-md text-muted-foreground opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none [&>svg]:size-5"
                >
                  <Close />
                  <span className="sr-only">Close</span>
                </AriaButton>
              )}
            </>
          )}
        </DialogPrimitive>
      </ModalPrimitive>
    </DialogOverlay>
  );
}

export interface DialogHeaderProps extends ComponentProps<"div"> {}

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1.5 text-left", className)}
      {...props}
    />
  );
}

export interface DialogTitleProps extends Omit<
  ComponentProps<typeof Heading>,
  "slot"
> {}

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <Heading
      slot="title"
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold text-title", className)}
      {...props}
    />
  );
}

export interface DialogDescriptionProps extends Omit<
  ComponentProps<typeof Text>,
  "slot"
> {}

export function DialogDescription({
  className,
  ...props
}: DialogDescriptionProps) {
  return (
    <Text
      slot="description"
      data-slot="dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface DialogFooterProps extends ComponentProps<"div"> {}

export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  );
}

export interface DialogCloseProps extends Omit<ButtonProps, "slot"> {}

export function DialogClose({
  className,
  appearance = "outline",
  ...props
}: DialogCloseProps) {
  return (
    <Button
      slot="close"
      data-slot="dialog-close"
      appearance={appearance}
      className={cn(className)}
      {...props}
    />
  );
}
