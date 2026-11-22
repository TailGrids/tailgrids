"use client";

import { cn } from "@/utils/cn";
import { Close } from "@tailgrids/icons";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import {
  Button as AriaButton,
  Dialog as SheetPrimitive,
  DialogTrigger as SheetTriggerPrimitive,
  Heading,
  Modal as ModalPrimitive,
  ModalOverlay as ModalOverlayPrimitive,
  Text,
  type DialogProps as SheetPrimitiveProps,
  type DialogTriggerProps as SheetTriggerPrimitiveProps,
  type ModalOverlayProps as ModalOverlayPrimitiveProps
} from "react-aria-components";
import { Button, type ButtonProps } from "./button";

export interface SheetTriggerProps extends SheetTriggerPrimitiveProps {}

export function SheetTrigger({ ...props }: SheetTriggerProps) {
  return (
    <SheetTriggerPrimitive data-slot="sheet-trigger" {...props} />
  );
}

export const sheetVariants = cva(
  "fixed z-50 flex flex-col gap-4 bg-popover p-6 text-popover-foreground shadow-lg outline-none transition-transform duration-300 ease-in-out data-entering:translate-x-0 data-entering:translate-y-0",
  {
    variants: {
      side: {
        right:
          "inset-y-0 right-0 h-full w-full min-w-xs border-l border-border pr-4 sm:max-w-sm data-entering:translate-x-full data-exiting:translate-x-full",
        left: "inset-y-0 left-0 h-full w-full min-w-xs border-r border-border sm:max-w-sm data-entering:-translate-x-full data-exiting:-translate-x-full",
        top: "inset-x-0 top-0 w-full border-b border-border data-entering:-translate-y-full data-exiting:-translate-y-full",
        bottom:
          "inset-x-0 bottom-0 w-full border-t border-border data-entering:translate-y-full data-exiting:translate-y-full"
      }
    },
    defaultVariants: {
      side: "right"
    }
  }
);

export interface SheetProps
  extends
    Omit<ModalOverlayPrimitiveProps, "className" | "children">,
    VariantProps<typeof sheetVariants> {
  className?: string;
  children: SheetPrimitiveProps["children"];
  showCloseButton?: boolean;
}

export function Sheet({
  className,
  children,
  side = "right",
  showCloseButton = true,
  isDismissable = true,
  ...props
}: SheetProps) {
  return (
    <ModalOverlayPrimitive
      data-slot="sheet-overlay"
      isDismissable={isDismissable}
      {...props}
      className={cn(
        "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300 data-entering:opacity-0 data-exiting:opacity-0"
      )}
    >
      <ModalPrimitive
        data-slot="sheet-content"
        data-side={side}
        className={cn(sheetVariants({ side }), className)}
      >
        <SheetPrimitive
          data-slot="sheet"
          className="relative flex flex-1 flex-col gap-4 outline-none"
        >
          {({ close }) => (
            <>
              {typeof children === "function" ? children({ close }) : children}
              {showCloseButton && (
                <AriaButton
                  slot="close"
                  aria-label="Close"
                  data-slot="sheet-close"
                  className={cn(
                    "absolute top-4 right-4 flex size-7 items-center justify-center rounded-md text-muted-foreground opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none [&>svg]:size-5",
                    side === "right" && "sm:right-0"
                  )}
                >
                  <Close />
                  <span className="sr-only">Close</span>
                </AriaButton>
              )}
            </>
          )}
        </SheetPrimitive>
      </ModalPrimitive>
    </ModalOverlayPrimitive>
  );
}

export interface SheetHeaderProps extends ComponentProps<"div"> {}

export function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 text-left", className)}
      {...props}
    />
  );
}

export interface SheetTitleProps extends Omit<
  ComponentProps<typeof Heading>,
  "slot"
> {}

export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <Heading
      slot="title"
      data-slot="sheet-title"
      className={cn("text-lg leading-none font-semibold text-title", className)}
      {...props}
    />
  );
}

export interface SheetDescriptionProps extends Omit<
  ComponentProps<typeof Text>,
  "slot"
> {}

export function SheetDescription({
  className,
  ...props
}: SheetDescriptionProps) {
  return (
    <Text
      slot="description"
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface SheetFooterProps extends ComponentProps<"div"> {
  showCloseButton?: boolean;
}

export function SheetFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: SheetFooterProps) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {showCloseButton && <SheetClose>Close</SheetClose>}
      {children}
    </div>
  );
}

export interface SheetCloseProps extends Omit<ButtonProps, "slot"> {}

export function SheetClose({
  className,
  appearance = "outline",
  ...props
}: SheetCloseProps) {
  return (
    <Button
      slot="close"
      data-slot="sheet-close"
      appearance={appearance}
      className={cn(className)}
      {...props}
    />
  );
}
