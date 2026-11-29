"use client";

import { cn } from "@/utils/cn";
import {
  Group as GroupPrimitive,
  type GroupProps
} from "react-aria-components";
import { Button, type ButtonProps } from "./button";
import { Input, type InputProps } from "./input";
import { Textarea, type TextareaProps } from "./text-area";

function InputGroup({ className, ...props }: GroupProps) {
  return (
    <GroupPrimitive
      data-slot="input-group"
      className={cn(
        "group/input-group relative flex w-full min-w-0 items-center rounded-lg border border-input bg-background text-title transition-colors outline-none has-disabled:bg-input/30 has-disabled:opacity-50 has-[[data-slot=input-group-control]:focus-visible]:border-ring/50 has-[[data-slot=input-group-control]:focus-visible]:ring-4 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/20 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-4 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:bg-input/30",
        className
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = {
  "inline-start": "order-first",
  "inline-end": "order-last",
  "block-start": "order-first w-full justify-start",
  "block-end": "order-last w-full justify-start"
} as const;

const INPUT_GROUP_ADDON_ALIGNS = [
  "inline-start",
  "inline-end",
  "block-start",
  "block-end"
] as const;

type InputGroupAddonAlign =
  (typeof INPUT_GROUP_ADDON_ALIGNS)[number];

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & {
  align?: InputGroupAddonAlign;
}) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "flex cursor-text items-center justify-center gap-2 px-3 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>svg:not([class*='size-'])]:size-4",
        inputGroupAddonVariants[align],
        className
      )}
      onClick={event => {
        if ((event.target as HTMLElement).closest("button")) return;
        event.currentTarget.parentElement
          ?.querySelector<HTMLInputElement>("input")
          ?.focus();
      }}
      {...props}
    />
  );
}

const inputGroupButtonVariants = {
  xs: "h-7 gap-1 px-3 text-xs [&_svg:not([class*='size-'])]:size-4",
  sm: "h-8 gap-2 px-3 text-sm [&_svg:not([class*='size-'])]:size-4",
  "icon-xs": "size-7 p-0 [&_svg:not([class*='size-'])]:size-4",
  "icon-sm": "size-8 p-0 [&_svg:not([class*='size-'])]:size-4"
} as const;

type InputGroupButtonSize = keyof typeof inputGroupButtonVariants;

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<ButtonProps, "size"> & {
  size?: InputGroupButtonSize;
  type?: "button" | "submit" | "reset";
}) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants[size], className)}
      {...props}
    />
  );
}

function InputGroupText({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  );
}

function InputGroupInput({ className, ...props }: InputProps) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "flex-1 rounded-none border-0 bg-transparent px-0 shadow-none ring-0 placeholder:text-muted-foreground focus-visible:border-0 focus-visible:ring-0 disabled:bg-transparent dark:bg-transparent",
        className
      )}
      {...props}
    />
  );
}

function InputGroupTextarea({ className, ...props }: TextareaProps) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:border-0 focus-visible:ring-0 disabled:bg-transparent dark:bg-transparent",
        className
      )}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea
};
