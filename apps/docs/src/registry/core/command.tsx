"use client";

import { cn } from "@/utils/cn";
import { Close, Search1 } from "@tailgrids/icons";
import * as React from "react";
import {
  Autocomplete,
  type AutocompleteProps,
  Button,
  Collection,
  composeRenderProps,
  Dialog,
  Header,
  Input,
  Menu,
  MenuItem,
  type MenuItemProps,
  type MenuProps,
  MenuSection,
  type MenuSectionProps,
  Modal,
  ModalOverlay,
  SearchField,
  type SearchFieldProps,
  Separator,
  type SeparatorProps,
  useFilter
} from "react-aria-components";

export interface CommandProps<T extends object> extends Omit<
  AutocompleteProps<T>,
  "children"
> {
  children: React.ReactNode;
  className?: string;
}

export function Command<T extends object>({
  children,
  className,
  ...props
}: CommandProps<T>) {
  const { contains } = useFilter({ sensitivity: "base" });

  return (
    <div
      data-slot="command"
      className={cn(
        "flex h-full w-full max-w-md flex-col overflow-hidden rounded-md bg-popover text-muted-foreground",
        className
      )}
    >
      <Autocomplete filter={contains} {...props}>
        {children}
      </Autocomplete>
    </div>
  );
}

export interface CommandDialogProps<T extends object> extends CommandProps<T> {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function CommandDialog<T extends object>({
  isOpen,
  onOpenChange,
  children,
  className,
  ...props
}: CommandDialogProps<T>) {
  React.useEffect(() => {
    const isMacUA = /mac(os|intosh)/i.test(navigator.userAgent);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "j" && (isMacUA ? e.metaKey : e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onOpenChange]);

  return (
    <ModalOverlay
      isDismissable
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      className={cn(
        "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm",
        "transition-opacity duration-200",
        "data-entering:opacity-0",
        "data-exiting:opacity-0"
      )}
    >
      <Modal
        className={cn(
          "fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 outline-none",
          "transition-all duration-200",
          "data-entering:scale-95 data-entering:opacity-0",
          "data-exiting:scale-95 data-exiting:opacity-0"
        )}
      >
        <Dialog data-slot="command-dialog" className="outline-none">
          <Command
            className={cn("overflow-hidden rounded-xl shadow-2xl", className)}
            {...props}
          >
            {children}
          </Command>
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}

export interface CommandInputProps extends SearchFieldProps {
  placeholder?: string;
}

export function CommandInput({ placeholder, ...props }: CommandInputProps) {
  return (
    <div className="flex items-center border-b border-border pr-2 pl-3">
      <Search1
        className="mr-2 h-5 w-5 shrink-0 text-muted-foreground opacity-50"
        aria-hidden="true"
      />
      <SearchField
        {...props}
        autoFocus
        className={cn(
          'group flex h-12 w-full items-center rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 [&_div]:flex [&_div]:w-full [&_div]:items-center [&_input]:min-w-0 [&_input]:flex-1 [&_input]:bg-transparent [&_input]:outline-none [&_input::-webkit-search-cancel-button]:appearance-none [&_svg[stroke-width="2"]]:hidden',
          props.className
        )}
        data-slot="command-input-wrapper"
      >
        <Input data-slot="command-input" placeholder={placeholder} />
        <Button className="pointer-events-none flex size-8 items-center justify-center rounded-lg bg-accent text-muted-foreground opacity-0 outline-none transition-opacity duration-200 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-data-empty:pointer-events-none! group-data-empty:opacity-0! hover:text-foreground focus-visible:ring-1 focus-visible:ring-border">
          <Close className="size-5" />
        </Button>
      </SearchField>
    </div>
  );
}

export function CommandList<T extends object>({
  children,
  className,
  renderEmptyState,
  ...props
}: MenuProps<T>) {
  let emptyStateChild: React.ReactNode = null;
  let validChildren: React.ReactNode | ((item: T) => React.ReactNode) =
    children;

  if (typeof children !== "function") {
    const newChildren: React.ReactNode[] = [];
    React.Children.forEach(children, child => {
      if (React.isValidElement(child) && child.type === CommandEmpty) {
        emptyStateChild = child;
      } else {
        newChildren.push(child);
      }
    });
    validChildren = newChildren;
  }

  return (
    <Menu
      {...props}
      data-slot="command-list"
      className={cn(
        "max-h-full overflow-x-hidden overflow-y-auto p-1 outline-none",
        className
      )}
      renderEmptyState={
        renderEmptyState || (() => emptyStateChild || <CommandEmpty />)
      }
    >
      {validChildren}
    </Menu>
  );
}

export function CommandEmpty({
  className,
  children = "No results found."
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      data-slot="command-empty"
      className={cn("py-6 text-center text-sm text-foreground", className)}
    >
      {children}
    </div>
  );
}

export interface CommandGroupProps<T> extends MenuSectionProps<T> {
  heading?: React.ReactNode;
}

export function CommandGroup<T extends object>({
  heading,
  children,
  className,
  ...props
}: CommandGroupProps<T>) {
  return (
    <MenuSection
      {...props}
      data-slot="command-group"
      className={cn("overflow-hidden p-1 text-foreground [&+&]:pt-0", className)}
    >
      {heading && (
        <Header className="p-1.5 text-xs font-medium text-muted-foreground">
          {heading}
        </Header>
      )}
      <Collection items={props.items}>{children}</Collection>
    </MenuSection>
  );
}

export function CommandSeparator({ className, ...props }: SeparatorProps) {
  return (
    <Separator
      data-slot="command-separator"
      className={cn("-mx-1 h-px bg-border", className)}
      {...props}
    />
  );
}

export function CommandItem({ className, children, ...props }: MenuItemProps) {
  const textValue =
    props.textValue || (typeof children === "string" ? children : undefined);

  return (
    <MenuItem
      {...props}
      data-slot="command-item"
      textValue={textValue}
      className={cn(
        "relative flex cursor-default items-center rounded-sm px-1.5 py-2 text-sm text-foreground select-none outline-none data-disabled:pointer-events-none data-disabled:opacity-50 data-focused:bg-accent data-focused:text-accent-foreground data-selected:bg-accent data-selected:text-accent-foreground hover:bg-accent focus:bg-accent",
        className
      )}
    >
      {composeRenderProps(children, (children, { selectionMode }) => (
        <span
          className={cn(
            "flex w-full items-center gap-2 [&_svg]:h-5 [&_svg]:w-5",
            selectionMode !== "none" && "pl-8"
          )}
        >
          {children}
        </span>
      ))}
    </MenuItem>
  );
}

export function CommandShortcut({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}
