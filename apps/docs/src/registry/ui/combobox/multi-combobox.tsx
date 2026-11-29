"use client";

import { cn } from "@/utils/cn";
import { Xmark2x } from "@tailgrids/icons";
import React from "react";
import type { Key } from "react-aria-components";
import { Combobox, type ComboboxProps } from "./combobox";

// MultiCombobox (Root)

export interface MultiComboboxProps<T extends object> extends Omit<
  ComboboxProps<T, "multiple">,
  "value" | "defaultValue" | "onChange" | "selectionMode"
> {
  value?: Key[];
  defaultValue?: Key[];
  onChange?: (keys: Key[]) => void;
}

/**
 * Tailgrids convenience wrapper (D13) over the multiple-selection Combobox.
 * Keeps the v3 `value` / `defaultValue` / `onChange(keys)` array API; the
 * selected keys are provided to `MultiComboboxDisplay` through context.
 */
export function MultiCombobox<T extends object>({
  children,
  value,
  defaultValue,
  onChange,
  ...props
}: MultiComboboxProps<T>) {
  const [internalValue, setInternalValue] = React.useState<Set<Key>>(
    () => new Set(defaultValue ?? [])
  );

  const selectedKeys = value ? new Set(value) : internalValue;

  const handleSelectionChange = (keys: Key[]) => {
    if (!value) {
      setInternalValue(new Set(keys));
    }
    onChange?.(keys);
  };

  const removeKey = (key: Key) => {
    const next = Array.from(selectedKeys).filter(
      selected => String(selected) !== String(key)
    );
    if (!value) {
      setInternalValue(new Set(next));
    }
    onChange?.(next);
  };

  return (
    <MultiComboboxContext.Provider value={{ selectedKeys, removeKey }}>
      <Combobox<T, "multiple">
        {...props}
        selectionMode="multiple"
        value={Array.from(selectedKeys)}
        onChange={handleSelectionChange}
      >
        {children}
      </Combobox>
    </MultiComboboxContext.Provider>
  );
}

// MultiCombobox context

export interface MultiComboboxContextValue {
  selectedKeys: Set<Key>;
  removeKey: (key: Key) => void;
}

export const MultiComboboxContext =
  React.createContext<MultiComboboxContextValue | null>(null);

// MultiCombobox Display (Tags)

export interface MultiComboboxDisplayProps extends React.HTMLAttributes<HTMLDivElement> {
  renderTag?: (key: Key) => React.ReactNode;
}

export function MultiComboboxDisplay({
  className,
  renderTag,
  ...props
}: MultiComboboxDisplayProps) {
  const context = React.useContext(MultiComboboxContext);
  if (!context) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)} {...props}>
      {Array.from(context.selectedKeys).map(key => (
        <React.Fragment key={key}>
          {renderTag ? (
            renderTag(key)
          ) : (
            <span
              data-slot="combobox-chip"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary dark:bg-primary/15"
            >
              {key}
              <button
                type="button"
                onClick={() => context.removeKey(key)}
                className="outline-none hover:text-primary/70"
              >
                <Xmark2x size={16} className="size-4!" />
              </button>
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
