"use client";

import { Switch } from "@/components/tailgrids/switch";

export default function SwitchWithoutLabelPreview() {
  return (
    <div className="mx-auto w-fit">
      <div className="flex items-center gap-8">
        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium text-muted-foreground">
            With Label
          </span>
          <Switch size="default" defaultSelected>
            Dark Mode
          </Switch>
        </div>
        <div className="h-12 w-px bg-border" />
        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium text-muted-foreground">
            Without Label
          </span>
          <Switch aria-label="Dark Mode Toggle" size="default" defaultSelected />
        </div>
      </div>
    </div>
  );
}
