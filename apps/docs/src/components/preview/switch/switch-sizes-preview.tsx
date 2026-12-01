"use client";

import { Switch } from "@/components/tailgrids/switch";

export default function SwitchSizesPreview() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6">
      <div className="flex items-center gap-8">
        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium text-muted-foreground">Small</span>
          <Switch size="sm" defaultSelected>
            Notifications
          </Switch>
        </div>
        <div className="h-12 w-px bg-border" />
        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium text-muted-foreground">
            Medium
          </span>
          <Switch size="default" defaultSelected>
            Dark Mode
          </Switch>
        </div>
      </div>
    </div>
  );
}
