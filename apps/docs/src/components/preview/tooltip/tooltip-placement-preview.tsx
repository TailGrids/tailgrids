"use client";

import { Tooltip, TooltipTrigger } from "@/components/tailgrids/tooltip";

const triggerStyles =
  "rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm transition hover:bg-accent";

export default function TooltipPlacementPreview() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center justify-center gap-6 p-8">
      <h3 className="text-base font-semibold text-title">
        All Placements Example
      </h3>

      <div className="grid w-full max-w-[320px] grid-cols-3 gap-4 rounded-lg border border-dashed border-border p-6">
        <div className="col-start-2 flex justify-center">
          <TooltipTrigger>
            <button className={triggerStyles}>Top</button>
            <Tooltip placement="top" offset={10}>
              Tooltip on top
            </Tooltip>
          </TooltipTrigger>
        </div>

        <div className="col-start-1 flex items-center justify-center">
          <TooltipTrigger>
            <button className={triggerStyles}>Left</button>
            <Tooltip placement="left" offset={10}>
              Tooltip on left
            </Tooltip>
          </TooltipTrigger>
        </div>

        <div className="col-start-3 flex items-center justify-center">
          <TooltipTrigger>
            <button className={triggerStyles}>Right</button>
            <Tooltip placement="right" offset={10}>
              Tooltip on right
            </Tooltip>
          </TooltipTrigger>
        </div>

        <div className="col-start-2 flex justify-center">
          <TooltipTrigger>
            <button className={triggerStyles}>Bottom</button>
            <Tooltip placement="bottom" offset={10}>
              Tooltip on bottom
            </Tooltip>
          </TooltipTrigger>
        </div>
      </div>
    </div>
  );
}
