"use client";

import { cn } from "@/utils/cn";
import { Check, ChevronRight } from "@tailgrids/icons";
import {
  Button as ButtonPrimitive,
  composeRenderProps,
  Header as HeaderPrimitive,
  MenuItem as MenuItemPrimitive,
  Menu as MenuPrimitive,
  MenuSection as MenuSectionPrimitive,
  MenuTrigger as MenuTriggerPrimitive,
  Popover as PopoverPrimitive,
  Separator as SeparatorPrimitive,
  SubmenuTrigger as SubmenuTriggerPrimitive,
  Toolbar,
  type MenuItemProps as MenuItemPrimitiveProps,
  type MenuSectionProps as MenuSectionPrimitiveProps
} from "react-aria-components";
import {
  createContext,
  type ComponentProps,
  type ReactNode,
  useContext,
  useId,
  useState
} from "react";

type MenubarContextValue = {
  openKey: string | null;
  setOpenKey: (key: string | null) => void;
};

const MenubarContext = createContext<MenubarContextValue | null>(null);

function useMenubarContext() {
  const context = useContext(MenubarContext);

  if (!context) {
    throw new Error("Menubar parts must be used within a Menubar");
  }

  return context;
}

const MenubarMenuContext = createContext<string | null>(null);

function useMenubarMenuContext() {
  const context = useContext(MenubarMenuContext);

  if (!context) {
    throw new Error("MenubarMenu parts must be used within a MenubarMenu");
  }

  return context;
}

type MenubarProps = Omit<ComponentProps<typeof Toolbar>, "children"> & {
  children?: ReactNode;
};

export function Menubar({ className, children, ...props }: MenubarProps) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <MenubarContext.Provider value={{ openKey, setOpenKey }}>
      <Toolbar
        data-slot="menubar"
        className={cn(
          "flex h-10 items-center gap-1 rounded-md border border-border bg-popover p-1",
          className
        )}
        {...props}
      >
        {children}
      </Toolbar>
    </MenubarContext.Provider>
  );
}

type MenubarMenuProps = Omit<
  ComponentProps<typeof MenuTriggerPrimitive>,
  "children" | "isOpen" | "onOpenChange"
> & { children?: ReactNode };

export function MenubarMenu({ children, ...props }: MenubarMenuProps) {
  const { openKey, setOpenKey } = useMenubarContext();
  const value = useId();

  return (
    <MenubarMenuContext.Provider value={value}>
      <MenuTriggerPrimitive
        data-slot="menubar-menu"
        isOpen={openKey === value}
        onOpenChange={isOpen => setOpenKey(isOpen ? value : null)}
        {...props}
      >
        {children}
      </MenuTriggerPrimitive>
    </MenubarMenuContext.Provider>
  );
}

export function MenubarTrigger({
  className,
  ...props
}: ComponentProps<typeof ButtonPrimitive>) {
  const { openKey } = useMenubarContext();
  const value = useMenubarMenuContext();

  return (
    <ButtonPrimitive
      data-slot="menubar-trigger"
      data-state={openKey === value ? "open" : "closed"}
      className={cn(
        "flex cursor-default items-center rounded-sm px-3 py-1.5 text-sm font-medium text-title outline-hidden select-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

type MenubarContentProps = Omit<
  ComponentProps<typeof MenuPrimitive<object>>,
  "children" | "className"
> &
  Pick<
    ComponentProps<typeof PopoverPrimitive>,
    "placement" | "offset" | "crossOffset"
  > & {
    "data-slot"?: string;
    className?: string;
    children?: ReactNode;
  };

export function MenubarContent({
  "data-slot": dataSlot = "menubar-content",
  placement = "bottom start",
  offset = 4,
  crossOffset = 0,
  className,
  children,
  ...props
}: MenubarContentProps) {
  return (
    <PopoverPrimitive
      data-slot={dataSlot}
      placement={placement}
      offset={offset}
      crossOffset={crossOffset}
      className={cn(
        "z-50 min-w-48 origin-(--trigger-anchor-point) overflow-clip rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md outline-none",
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

export function MenubarGroup({
  ...props
}: Omit<MenuSectionPrimitiveProps<object>, "children"> & {
  children?: ReactNode;
}) {
  return <MenuSectionPrimitive data-slot="menubar-group" {...props} />;
}

export function MenubarLabel({
  className,
  ...props
}: ComponentProps<typeof HeaderPrimitive>) {
  return (
    <HeaderPrimitive
      data-slot="menubar-label"
      className={cn("px-2 py-1.5 text-sm font-semibold text-title", className)}
      {...props}
    />
  );
}

export function MenubarItem({
  className,
  variant = "default",
  children,
  ...props
}: MenuItemPrimitiveProps<object> & {
  variant?: "default" | "destructive";
}) {
  return (
    <MenuItemPrimitive
      data-slot="menubar-item"
      data-variant={variant}
      textValue={typeof children === "string" ? children : props.textValue}
      className={composeRenderProps(
        className,
        (className, { selectionMode, isSelected }) =>
          cn(
            "group/menubar-item relative flex cursor-default items-center gap-1.5 rounded-sm text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            selectionMode === "none"
              ? "px-2 py-1.5 focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive"
              : "py-1 pr-8 pl-2 focus:bg-accent focus:text-accent-foreground",
            className
          )
      )}
      {...props}
    >
      {composeRenderProps(children, (children, { selectionMode, isSelected }) => (
        <>
          {selectionMode !== "none" && isSelected ? (
            <span className="pointer-events-none absolute right-2 flex items-center justify-center">
              <Check />
            </span>
          ) : null}
          {children}
        </>
      ))}
    </MenuItemPrimitive>
  );
}

export function MenubarSub(
  props: ComponentProps<typeof SubmenuTriggerPrimitive>
) {
  return <SubmenuTriggerPrimitive data-slot="menubar-sub" {...props} />;
}

export function MenubarSubTrigger({
  className,
  children,
  ...props
}: MenuItemPrimitiveProps<object>) {
  return (
    <MenuItemPrimitive
      data-slot="menubar-sub-trigger"
      textValue={typeof children === "string" ? children : props.textValue}
      className={cn(
        "flex cursor-default items-center gap-1.5 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {composeRenderProps(children, children => (
        <>
          {children}
          <ChevronRight className="ml-auto size-4" />
        </>
      ))}
    </MenuItemPrimitive>
  );
}

export function MenubarSubContent({
  placement = "end top",
  crossOffset = -3,
  offset = 0,
  className,
  ...props
}: MenubarContentProps) {
  return (
    <MenubarContent
      data-slot="menubar-sub-content"
      className={cn("w-auto min-w-32 shadow-lg", className)}
      placement={placement}
      crossOffset={crossOffset}
      offset={offset}
      {...props}
    />
  );
}

export function MenubarSeparator({
  className,
  ...props
}: ComponentProps<typeof SeparatorPrimitive>) {
  return (
    <SeparatorPrimitive
      data-slot="menubar-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

export function MenubarShortcut({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-focus/menubar-item:text-accent-foreground",
        className
      )}
      {...props}
    />
  );
}
