"use client";

import { cn } from "@/utils/cn";
import { Check, ChevronDown, Search1 } from "@tailgrids/icons";
import * as React from "react";
import {
  Button as ButtonPrimitive,
  type ButtonProps as ButtonPrimitiveProps,
  Header as HeaderPrimitive,
  type HeaderProps,
  ListBox as ListBoxPrimitive,
  ListBoxItem as ListBoxItemPrimitive,
  type ListBoxItemProps,
  type ListBoxProps,
  ListBoxSection as ListBoxSectionPrimitive,
  type ListBoxSectionProps,
  Popover as PopoverPrimitive,
  type PopoverProps,
  SearchField,
  type SearchFieldProps,
  Select as SelectPrimitive,
  type SelectProps as SelectPrimitiveProps,
  SelectValue as SelectValuePrimitive,
  type SelectValueProps,
  Separator as SeparatorPrimitive,
  type SeparatorProps
} from "react-aria-components";

type SelectionMode = "single" | "multiple";

// Select (Root)

export type SelectProps<T extends object = object, M extends SelectionMode = "single"> =
  Omit<SelectPrimitiveProps<T, M>, "className"> & {
    className?: string;
  };

export function Select<T extends object = object, M extends SelectionMode = "single">({
  className,
  ...props
}: SelectProps<T, M>) {
  return (
    <SelectPrimitive
      data-slot="select"
      className={cn("group flex w-full flex-col gap-2", className)}
      {...props}
    />
  );
}

// SelectTrigger

export type SelectTriggerProps = Omit<ButtonPrimitiveProps, "children"> & {
  children?: React.ReactNode;
  size?: "sm" | "default";
};

export function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectTriggerProps) {
  return (
    <ButtonPrimitive
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex w-full items-center justify-between gap-2 rounded-lg border border-input bg-background py-2.5 pr-2 pl-2.5 text-sm whitespace-nowrap text-title transition-colors outline-none select-none",
        "focus-visible:border-ring/50 focus-visible:ring-4 focus-visible:ring-ring/20",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/20",
        "dark:bg-input/30",
        "data-[size=sm]:rounded-md data-[size=sm]:py-1.5 data-[size=sm]:text-xs",
        "*:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children}
      <span className="flex items-center">
        <ChevronDown
          aria-hidden="true"
          className="size-4 text-muted-foreground transition-transform duration-200 group-data-[open]:rotate-180"
        />
      </span>
    </ButtonPrimitive>
  );
}

// SelectValue

export function SelectValue<T extends object>({
  className,
  children,
  ...props
}: SelectValueProps<T>) {
  return (
    <SelectValuePrimitive
      data-slot="select-value"
      className={cn(
        "flex flex-1 truncate text-left data-[placeholder]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {typeof children === "function"
        ? children
        : ({ selectedItems, selectedText, defaultChildren }) =>
            selectedItems.length > 1 ? selectedText : defaultChildren}
    </SelectValuePrimitive>
  );
}

// SelectPopover

export type SelectPopoverProps = Omit<PopoverProps, "className"> & {
  className?: string;
};

export function SelectPopover({
  className,
  ...props
}: SelectPopoverProps) {
  return (
    <PopoverPrimitive
      data-slot="select-content"
      className={cn(
        "cn-menu-target relative z-50 w-(--trigger-width) min-w-36 origin-(--trigger-anchor-point) overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-md ring-1 ring-border duration-100",
        "data-entering:animate-in data-entering:fade-in-0 data-entering:zoom-in-95 data-exiting:animate-out data-exiting:fade-out-0 data-exiting:zoom-out-95",
        className
      )}
      {...props}
    />
  );
}

// SelectContent

export type SelectContentProps = Omit<SelectPopoverProps, "children"> & {
  children?: React.ReactNode;
};

export function SelectContent({
  className,
  children,
  ...props
}: SelectContentProps) {
  return (
    <SelectPopover className={className} {...props}>
      <SelectList>{children}</SelectList>
    </SelectPopover>
  );
}

// SelectList

export function SelectList<T extends object>({
  className,
  ...props
}: ListBoxProps<T>) {
  return (
    <ListBoxPrimitive
      data-slot="select-list"
      className={cn(
        "group/select-list max-h-[inherit] overflow-x-hidden overflow-y-auto p-1 outline-hidden data-empty:p-0",
        className
      )}
      {...props}
    />
  );
}

// SelectInput

export function SelectInput({ className, ...props }: SearchFieldProps) {
  return (
    <SearchField
      data-slot="select-input"
      className={cn("border-b border-border p-2", className)}
      {...props}
    >
      <div className="relative flex items-center">
        <Search1
          aria-hidden="true"
          className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
        />
        <div className="w-full [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-input [&_input]:bg-background [&_input]:py-1.5 [&_input]:pr-3 [&_input]:pl-9 [&_input]:text-sm [&_input]:text-foreground [&_input]:outline-none [&_input:focus-visible]:border-ring/50 [&_input:focus-visible]:ring-4 [&_input:focus-visible]:ring-ring/20" />
      </div>
    </SearchField>
  );
}

// SelectItem

export function SelectItem({
  className,
  children,
  ...props
}: ListBoxItemProps) {
  return (
    <ListBoxItemPrimitive
      data-slot="select-item"
      textValue={
        props.textValue ?? (typeof children === "string" ? children : undefined)
      }
      className={cn(
        "group/item relative flex w-full cursor-pointer items-center gap-3 rounded-md py-1 pr-7 pl-1.5 text-sm text-foreground outline-hidden select-none",
        "data-focused:bg-accent data-focused:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {renderProps => (
        <>
          <span className="flex flex-1 shrink-0 items-center gap-2 whitespace-nowrap">
            {typeof children === "function" ? children(renderProps) : children}
          </span>
          {renderProps.isSelected && (
            <span className="pointer-events-none absolute right-1 flex size-5 items-center justify-center">
              <Check className="size-4" />
            </span>
          )}
        </>
      )}
    </ListBoxItemPrimitive>
  );
}

// SelectGroup

export function SelectGroup<T extends object>({
  className,
  ...props
}: ListBoxSectionProps<T>) {
  return (
    <ListBoxSectionPrimitive
      data-slot="select-group"
      className={cn("scroll-my-1", className)}
      {...props}
    />
  );
}

// SelectLabel

export function SelectLabel({ className, ...props }: HeaderProps) {
  return (
    <HeaderPrimitive
      data-slot="select-label"
      className={cn(
        "px-3 py-2 text-xs font-medium text-muted-foreground select-none",
        className
      )}
      {...props}
    />
  );
}

// SelectSeparator

export function SelectSeparator({
  className,
  ...props
}: Omit<SeparatorProps, "className"> & { className?: string }) {
  return (
    <SeparatorPrimitive
      data-slot="select-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

// SelectEmpty

export function SelectEmpty({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="select-empty"
      className={cn(
        "flex w-full justify-center px-4 py-6 text-center text-sm text-muted-foreground select-none",
        className
      )}
      {...props}
    />
  );
}
