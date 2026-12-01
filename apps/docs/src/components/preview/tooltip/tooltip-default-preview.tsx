"use client";

import { Tooltip, TooltipTrigger } from "@/components/tailgrids/tooltip";

export default function TooltipDefaultPreview() {
  return (
    <div className="mx-auto flex w-full max-w-lg items-center justify-center p-8">
      <TooltipTrigger>
        <button className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/70 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring/20">
          Hover me
        </button>
        <Tooltip>This is a tooltip</Tooltip>
      </TooltipTrigger>
    </div>
  );
}
