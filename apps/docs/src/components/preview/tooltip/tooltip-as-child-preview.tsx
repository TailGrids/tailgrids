"use client";

import { Tooltip, TooltipTrigger } from "@/components/tailgrids/tooltip";

export default function TooltipAsChildPreview() {
  return (
    <div className="mx-auto flex w-full max-w-lg items-center justify-center gap-4 p-8">
      <TooltipTrigger>
        <a
          href="#"
          className="font-semibold text-primary underline-offset-4 hover:text-primary/70 hover:underline"
        >
          View Details
        </a>
        <Tooltip>Click to see the full report.</Tooltip>
      </TooltipTrigger>
    </div>
  );
}
