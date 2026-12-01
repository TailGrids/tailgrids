"use client";

import { Tooltip, TooltipTrigger } from "@/components/tailgrids/tooltip";
import { cn } from "@/utils/cn";
import * as React from "react";

export default function TooltipControlledPreview() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center justify-center gap-8 p-8">
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground">
          The tooltip state is controlled by the parent.
        </p>

        <TooltipTrigger isOpen={open} onOpenChange={setOpen}>
          <button
            onClick={() => setOpen(prev => !prev)}
            className="rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-lg transition hover:bg-foreground/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring/20"
          >
            {open ? "Click to Close" : "Click to Open"}
          </button>
          <Tooltip>
            <p className="text-sm">Controlled Tooltip Content</p>
          </Tooltip>
        </TooltipTrigger>
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-4 py-2">
        <div
          className={cn(
            "size-2.5 rounded-full",
            open ? "bg-success" : "bg-muted-foreground"
          )}
        />
        <span className="text-sm font-medium text-muted-foreground">
          State: <span className="font-mono">{open.toString()}</span>
        </span>
      </div>
    </div>
  );
}
