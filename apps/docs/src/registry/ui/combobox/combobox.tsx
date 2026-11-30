"use client";

import { cn } from "@/utils/cn";
import { Check, ChevronDown, Xmark } from "@tailgrids/icons";
import * as React from "react";
import {
  Button as TriggerButton,
  type ButtonProps,
  Collection,
  ComboBox as ComboBoxPrimitive,
  ComboBoxStateContext,
  type ComboBoxProps as ComboBoxPrimitiveProps,
  ComboBoxValue as ComboBoxValuePrimitive,
  type ComboBoxValueProps,
  composeRenderProps,
  Group,
  type GroupProps,
  Header as HeaderPrimitive,
  type HeaderProps,
  Input as InputPrimitive,
  type InputProps,
  ListBox as ListBoxPrimitive,
  ListBoxItem as ListBoxItemPrimitive,
  type ListBoxItemProps,
  type ListBoxProps,
  ListBoxSection as ListBoxSectionPrimitive,
  type ListBoxSectionProps,
  Popover as PopoverPrimitive,
  type PopoverProps,
  type SeparatorProps,
  Separator as SeparatorPrimitive,
  Tag as TagPrimitive,
  type TagProps
} from "react-aria-components";

type SelectionMode = "single" | "multiple";

// Combobox (Root)

export type ComboboxProps<
  T extends object = object,
  M extends SelectionMode = "single"
> = Omit<ComboBoxPrimitiveProps<T, M>, "className"> & {
  className?: string;
  /**
   * A convenience wrapper around the `items` prop so a collection of objects
   * can be mapped with `(item) => <ComboboxItem>`, as in v3.
   */
  children?: ComboBoxPrimitiveProps<T, M>["children"];
};

export function Combobox<
  T extends object = object,
  M extends SelectionMode = "single"
>({
  className,
  allowsEmptyCollection = true,
  ...props
}: ComboboxProps<T, M>) {
  return (
    <ComboBoxPrimitive
      data-slot="combobox"
      allowsEmptyCollection={allowsEmptyCollection}
      className={cn("group flex w-full flex-col gap-2", className)}
      {...props}
    />
  );
}

// ComboboxInput

export type ComboboxInputProps = InputProps & {
  showTrigger?: boolean;
};

export function ComboboxInput({
  className,
  children,
  ...props
}: ComboboxInputProps) {
  return (
    <Group
      data-slot="combobox-input-wrapper"
      className="group/combobox-input relative flex min-h-12 w-full items-center rounded-lg border border-input bg-background transition-colors hover:border-input focus-within:border-ring/50 focus-within:ring-4 focus-within:ring-ring/20 group-data-[invalid]/combobox:border-destructive group-data-[invalid]/combobox:focus-within:ring-destructive/20 group-data-[disabled]/combobox:opacity-50 dark:bg-input/30"
    >
      <InputPrimitive
        data-slot="combobox-input"
        className={cn(
          "absolute inset-0 w-full min-h-12 bg-transparent py-2.5 pl-4 pr-10 font-medium text-foreground placeholder:text-muted-foreground outline-none disabled:cursor-not-allowed",
          className
        )}
        {...props}
      />
      {children}
    </Group>
  );
}

// ComboboxTrigger

export function ComboboxTrigger({
  className,
  children,
  ...props
}: Omit<ButtonProps, "children"> & { children?: React.ReactNode }) {
  const state = React.useContext(ComboBoxStateContext);

  return (
    <TriggerButton
      data-slot="combobox-trigger"
      className={cn(
        "absolute right-2 flex items-center justify-center p-1 text-muted-foreground outline-none hover:text-title data-focus-visible:text-title data-disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "size-5 transition-transform duration-200",
          state?.isOpen && "rotate-180"
        )}
      />
    </TriggerButton>
  );
}

// ComboboxValue

export function ComboboxValue<T extends object>(
  props: ComboBoxValueProps<T>
) {
  return <ComboBoxValuePrimitive data-slot="combobox-value" {...props} />;
}

// ComboboxContent

export type ComboboxContentProps = Omit<PopoverProps, "className"> & {
  className?: string;
};

export function ComboboxContent({
  className,
  ...props
}: ComboboxContentProps) {
  return (
    <PopoverPrimitive
      data-slot="combobox-content"
      className={cn(
        "relative z-50 max-h-72 w-(--trigger-width) min-w-36 origin-(--trigger-anchor-point) overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-md ring-1 ring-border duration-100",
        "data-entering:animate-in data-entering:fade-in-0 data-entering:zoom-in-95 data-exiting:animate-out data-exiting:fade-out-0 data-exiting:zoom-out-95",
        "[&:not(:has([data-slot=combobox-list],[data-slot=combobox-empty]))]:hidden",
        className
      )}
      {...props}
    />
  );
}

// ComboboxList

export function ComboboxList<T extends object>({
  className,
  ...props
}: ListBoxProps<T>) {
  const state = React.useContext(ComboBoxStateContext);

  if (state?.collection.size === 0) {
    return null;
  }

  return (
    <ListBoxPrimitive
      data-slot="combobox-list"
      className={cn(
        "group/combobox-content max-h-[inherit] scroll-py-1 overflow-y-auto overscroll-contain p-1 outline-hidden data-empty:p-0",
        className
      )}
      {...props}
    />
  );
}

// ComboboxItem

export function ComboboxItem<T extends object>({
  className,
  children,
  ...props
}: ListBoxItemProps<T>) {
  return (
    <ListBoxItemPrimitive
      data-slot="combobox-item"
      textValue={
        props.textValue ?? (typeof children === "string" ? children : undefined)
      }
      className={cn(
        "group/item relative flex w-full cursor-pointer items-center gap-3 rounded-md py-2 pr-7 pl-2 text-sm font-medium text-title outline-hidden select-none",
        "data-focused:bg-accent data-focused:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {composeRenderProps(children, (children, { isSelected }) => (
        <>
          {children}
          <span className="pointer-events-none absolute right-1 flex size-5 items-center justify-center">
            {isSelected && <Check className="size-4" />}
          </span>
        </>
      ))}
    </ListBoxItemPrimitive>
  );
}

// ComboboxGroup

export function ComboboxGroup<T extends object>({
  className,
  ...props
}: ListBoxSectionProps<T>) {
  return (
    <ListBoxSectionPrimitive
      data-slot="combobox-group"
      className={cn(className)}
      {...props}
    />
  );
}

// ComboboxLabel

export function ComboboxLabel({ className, ...props }: HeaderProps) {
  return (
    <HeaderPrimitive
      data-slot="combobox-label"
      className={cn(
        "px-2 py-1.5 text-xs text-muted-foreground select-none",
        className
      )}
      {...props}
    />
  );
}

// ComboboxEmpty

export function ComboboxEmpty({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const state = React.useContext(ComboBoxStateContext);

  if (state && state.collection.size > 0) {
    return null;
  }

  return (
    <div
      data-slot="combobox-empty"
      className={cn(
        "flex w-full justify-center px-4 py-6 text-center text-sm text-muted-foreground select-none",
        className
      )}
      {...props}
    />
  );
}

// ComboboxSeparator

export function ComboboxSeparator({
  className,
  ...props
}: Omit<SeparatorProps, "className"> & { className?: string }) {
  return (
    <SeparatorPrimitive
      data-slot="combobox-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

// ComboboxCollection

export const ComboboxCollection = Collection;

// ComboboxChips / ComboboxChip / ComboboxChipList / ComboboxChipsInput

export function ComboboxChips({ className, ...props }: GroupProps) {
  return (
    <Group
      data-slot="combobox-chips"
      className={cn(
        "flex min-h-12 flex-wrap items-center gap-1 rounded-lg border border-input bg-background bg-clip-padding px-2.5 py-1.5 text-sm transition-colors focus-within:border-ring/50 focus-within:ring-4 focus-within:ring-ring/20 has-aria-invalid:border-destructive has-aria-invalid:ring-4 has-aria-invalid:ring-destructive/20 dark:bg-input/30",
        className
      )}
      {...props}
    />
  );
}

export function ComboboxChipList<T extends object>(
  props: React.ComponentProps<typeof ComboBoxValuePrimitive<T>>
) {
  return (
    <ComboBoxValuePrimitive<T>
      data-slot="combobox-chip-list"
      className="contents"
      {...props}
    />
  );
}

export function ComboboxChip({
  className,
  children,
  ...props
}: Omit<TagProps, "children"> & { children?: React.ReactNode }) {
  return (
    <TagPrimitive
      data-slot="combobox-chip"
      className={cn(
        "flex h-6 w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
      <TriggerButton
        slot="remove"
        data-slot="combobox-chip-remove"
        className="-mr-0.5 flex shrink-0 items-center justify-center rounded-sm p-0.5 opacity-50 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/20"
      >
        <Xmark aria-hidden="true" className="size-3" />
      </TriggerButton>
    </TagPrimitive>
  );
}

export function ComboboxChipsInput({ className, ...props }: InputProps) {
  const state = React.useContext(ComboBoxStateContext);

  return (
    <InputPrimitive
      data-slot="combobox-chip-input"
      className={cn("min-w-16 flex-1 bg-transparent outline-none", className)}
      onKeyDown={event => {
        if (
          event.key === "Backspace" &&
          event.currentTarget.value === "" &&
          Array.isArray(state?.value) &&
          state.value.length > 0
        ) {
          event.preventDefault();
          state.setValue(state.value.slice(0, -1));
        }
        props.onKeyDown?.(event);
      }}
      {...props}
    />
  );
}

export function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}
