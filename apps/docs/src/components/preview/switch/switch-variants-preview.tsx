"use client";

import { Switch } from "@/components/tailgrids/switch";

export default function SwitchVariantsPreview() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-8">
        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium text-muted-foreground">
            Default
          </span>
          <Switch variant="default" defaultSelected>
            On
          </Switch>
          <Switch variant="default">Off</Switch>
        </div>
        <div className="h-full w-px bg-border" />
        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium text-muted-foreground">New</span>
          <Switch variant="new" defaultSelected>
            On
          </Switch>
          <Switch variant="new">Off</Switch>
        </div>
      </div>
    </div>
  );
}
