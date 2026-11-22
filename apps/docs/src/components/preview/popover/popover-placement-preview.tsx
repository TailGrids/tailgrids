"use client";

import { Button } from "@/registry/core/button";
import { Popover, PopoverDescription } from "@/registry/core/popover";
import { cn } from "@/utils/cn";
import { useEffect, useRef, useState, type ComponentProps } from "react";

type Placement = NonNullable<ComponentProps<typeof Popover>["placement"]>;

export default function PopoverPlacementPreview() {
  const [placement, setPlacement] = useState<Placement>("bottom");
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const active = cells.find(c => c.id === placement)!;

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => setIsOpen(true), 400);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <div className="flex w-full flex-col items-center gap-6 sm:flex-row sm:justify-evenly sm:gap-16">
      <div>
        <div ref={triggerRef} className="inline-block">
          <Button appearance="outline" onPress={() => setIsOpen(v => !v)}>
            Open Popover
          </Button>
        </div>

        <Popover
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          triggerRef={triggerRef}
          placement={placement}
          className="max-w-xs shadow-lg"
        >
          <PopoverDescription>
            The popover uses placement=&quot;{active.hint}&quot; and the arrow
            rotates automatically to match.
          </PopoverDescription>
        </Popover>
      </div>

      <div className="flex flex-col items-center gap-3">
        <div
          className="grid gap-1"
          style={{
            gridTemplateColumns: "repeat(5, 2rem)",
            gridTemplateRows: "repeat(5, 2rem)"
          }}
          role="radiogroup"
          aria-label="Popover placement"
        >
          {Array.from({ length: 25 }).map((_, index) => {
            const row = Math.floor(index / 5);
            const col = index % 5;
            const isCenter = row === 2 && col === 2;
            const cell = cells.find(c => c.row === row && c.col === col);
            if (!cell) {
              return (
                <div
                  key={index}
                  aria-hidden
                  className={cn(
                    isCenter && "rounded-md border border-dashed border-border"
                  )}
                />
              );
            }
            const isActive = cell.id === placement;
            return (
              <button
                key={cell.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                aria-label={cell.label}
                onClick={() => setPlacement(cell.id)}
                className={cn(
                  "rounded-md border transition",
                  isActive
                    ? "border-primary bg-primary"
                    : "border-border bg-background hover:bg-accent"
                )}
              />
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground">
          Placement: &quot;{active.hint.split("-").join(" ")}&quot;
        </p>
      </div>
    </div>
  );
}

type Cell = {
  id: Placement;
  label: string;
  hint: string;
  /** row in the 5x5 grid (0-4) */
  row: number;
  /** col in the 5x5 grid (0-4) */
  col: number;
};

const cells: Cell[] = [
  { id: "top start", label: "Top Start", hint: "top-start", row: 0, col: 1 },
  { id: "top", label: "Top", hint: "top", row: 0, col: 2 },
  { id: "top end", label: "Top End", hint: "top-end", row: 0, col: 3 },
  { id: "left top", label: "Left Top", hint: "left-top", row: 1, col: 0 },
  { id: "left", label: "Left", hint: "left", row: 2, col: 0 },
  {
    id: "left bottom",
    label: "Left Bottom",
    hint: "left-bottom",
    row: 3,
    col: 0
  },
  { id: "right top", label: "Right Top", hint: "right-top", row: 1, col: 4 },
  { id: "right", label: "Right", hint: "right", row: 2, col: 4 },
  {
    id: "right bottom",
    label: "Right Bottom",
    hint: "right-bottom",
    row: 3,
    col: 4
  },
  {
    id: "bottom start",
    label: "Bottom Start",
    hint: "bottom-start",
    row: 4,
    col: 1
  },
  { id: "bottom", label: "Bottom", hint: "bottom", row: 4, col: 2 },
  { id: "bottom end", label: "Bottom End", hint: "bottom-end", row: 4, col: 3 }
];
