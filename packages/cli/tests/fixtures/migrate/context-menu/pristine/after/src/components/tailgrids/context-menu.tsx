"use client";

import { cn } from "@/utils/cn";
import { Check, ChevronRight } from "@tailgrids/icons";
import { cva } from "class-variance-authority";
import * as React from "react";
import type { ComponentProps } from "react";
import { useContextMenu } from "react-aria/useContextMenu";
import {
  composeRenderProps,
  Header as HeaderPrimitive,
  MenuItem as MenuItemPrimitive,
  Menu as MenuPrimitive,
  MenuSection as MenuSectionPrimitive,
  MenuTrigger as MenuTriggerPrimitive,
  Popover as PopoverPrimitive,
  Separator as SeparatorPrimitive,
  SubmenuTrigger as SubmenuTriggerPrimitive,
  type MenuItemProps as MenuItemPrimitiveProps,
  type MenuSectionProps as MenuSectionPrimitiveProps
} from "react-aria-components";

const ContextMenuAnchorContext =
  React.createContext<React.RefObject<HTMLElement | null> | null>(null);

export function ContextMenuTrigger({
  className,
  children,
  isOpen: isOpenProp,
  onOpenChange,
  ...props
}: Omit<ComponentProps<typeof MenuTriggerPrimitive>, "trigger"> & {
  className?: string;
}) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [position, setPosition] = React.useState<{ x: number; y: number } | null>(
    null
  );
  const containerRef = React.useRef<HTMLDivElement>(null);
  const anchorRef = React.useRef<HTMLSpanElement>(null);

  const isOpen = isOpenProp ?? internalOpen;
  const handleOpenChange = React.useCallback(
    (open: boolean) => {
      if (isOpenProp === undefined) {
        setInternalOpen(open);
      }
      onOpenChange?.(open);
    },
    [isOpenProp, onOpenChange]
  );

  const { contextMenuProps } = useContextMenu({
    onContextMenu: event => {
      setPosition({ x: event.x, y: event.y });
      handleOpenChange(true);
    }
  });

  const [trigger, ...menu] = React.Children.toArray(children);

  return (
    <MenuTriggerPrimitive
      isOpen={isOpen}
      onOpenChange={handleOpenChange}
      {...props}
    >
      <div
        {...contextMenuProps}
        ref={containerRef}
        data-slot="context-menu-trigger"
        className={cn("relative select-none text-title", className)}
      >
        {trigger}
        {position ? (
          <span
            ref={anchorRef}
            aria-hidden="true"
            className="pointer-events-none absolute size-0"
            style={{ left: position.x, top: position.y }}
          />
        ) : null}
      </div>
      <ContextMenuAnchorContext.Provider
        value={position ? anchorRef : containerRef}
      >
        {menu}
      </ContextMenuAnchorContext.Provider>
    </MenuTriggerPrimitive>
  );
}

type ContextMenuProps = Omit<
  ComponentProps<typeof MenuPrimitive<object>>,
  "children" | "className"
> &
  Pick<
    ComponentProps<typeof PopoverPrimitive>,
    "placement" | "offset" | "crossOffset"
  > & {
    "data-slot"?: string;
    className?: string;
    children?: React.ReactNode;
  };

export function ContextMenu({
  "data-slot": dataSlot = "context-menu-content",
  placement = "bottom start",
  offset = 4,
  crossOffset = 0,
  className,
  children,
  ...props
}: ContextMenuProps) {
  const anchorRef = React.useContext(ContextMenuAnchorContext);

  return (
    <PopoverPrimitive
      data-slot={dataSlot}
      triggerRef={anchorRef ?? undefined}
      placement={placement}
      offset={offset}
      crossOffset={crossOffset}
      className={cn(
        "z-50 min-w-36 origin-(--trigger-anchor-point) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md outline-none",
        className
      )}
    >
      <MenuPrimitive
        className="max-h-[inherit] overflow-x-hidden overflow-y-auto outline-hidden"
        {...props}
      >
        {children}
      </MenuPrimitive>
    </PopoverPrimitive>
  );
}

export function ContextMenuGroup({
  ...props
}: Omit<MenuSectionPrimitiveProps<object>, "children"> & {
  children?: React.ReactNode;
}) {
  return <MenuSectionPrimitive data-slot="context-menu-group" {...props} />;
}

export function ContextMenuLabel({
  className,
  inset,
  ...props
}: ComponentProps<typeof HeaderPrimitive> & {
  inset?: boolean;
}) {
  return (
    <HeaderPrimitive
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn(
        "px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7",
        className
      )}
      {...props}
    />
  );
}

export const contextMenuItemVariants = cva(
  "group/context-menu-item relative flex cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      selectionMode: {
        none: "gap-1.5 rounded-md px-1.5 py-1 text-sm focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg:not([class*='size-'])]:size-4 focus:*:[svg]:text-accent-foreground data-[variant=destructive]:*:[svg]:text-destructive",
        single:
          "gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm focus:bg-accent focus:text-accent-foreground data-inset:pl-7 [&_svg:not([class*='size-'])]:size-4",
        multiple:
          "gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm focus:bg-accent focus:text-accent-foreground data-inset:pl-7 [&_svg:not([class*='size-'])]:size-4"
      }
    }
  }
);

export function ContextMenuItem({
  className,
  inset,
  variant = "default",
  children,
  ...props
}: MenuItemPrimitiveProps<object> & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <MenuItemPrimitive
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      textValue={typeof children === "string" ? children : props.textValue}
      className={composeRenderProps(className, (className, { selectionMode }) =>
        cn(contextMenuItemVariants({ selectionMode }), className)
      )}
      {...props}
    >
      {composeRenderProps(
        children,
        (children, { isSelected, selectionMode }) => (
          <>
            {selectionMode !== "none" ? (
              <span
                className="pointer-events-none absolute right-2 flex items-center justify-center"
                data-slot={
                  selectionMode === "single"
                    ? "context-menu-radio-item-indicator"
                    : "context-menu-checkbox-item-indicator"
                }
              >
                {isSelected ? <Check /> : null}
              </span>
            ) : null}
            {children}
          </>
        )
      )}
    </MenuItemPrimitive>
  );
}

export function ContextMenuSub(
  props: ComponentProps<typeof SubmenuTriggerPrimitive>
) {
  return (
    <ContextMenuAnchorContext.Provider value={null}>
      <SubmenuTriggerPrimitive data-slot="context-menu-sub" {...props} />
    </ContextMenuAnchorContext.Provider>
  );
}

export function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuItemPrimitiveProps<object> & {
  inset?: boolean;
}) {
  return (
    <MenuItemPrimitive
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      textValue={typeof children === "string" ? children : props.textValue}
      className={cn(
        "flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {composeRenderProps(children, children => (
        <>
          {children}
          <ChevronRight className="ml-auto" />
        </>
      ))}
    </MenuItemPrimitive>
  );
}

export function ContextMenuSubContent({
  placement = "end top",
  crossOffset = -3,
  offset = 0,
  className,
  ...props
}: ContextMenuProps) {
  return (
    <ContextMenu
      data-slot="context-menu-sub-content"
      className={cn("w-auto min-w-32 border shadow-lg", className)}
      placement={placement}
      crossOffset={crossOffset}
      offset={offset}
      {...props}
    />
  );
}

export function ContextMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof SeparatorPrimitive>) {
  return (
    <SeparatorPrimitive
      data-slot="context-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

export function ContextMenuShortcut({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-focus/context-menu-item:text-accent-foreground",
        className
      )}
      {...props}
    />
  );
}
