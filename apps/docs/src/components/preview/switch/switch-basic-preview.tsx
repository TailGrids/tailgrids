"use client";

import { Switch } from "@/components/tailgrids/switch";

export default function SwitchBasicPreview() {
  return (
    <div className="flex items-center gap-4">
      <Switch defaultSelected>Enable Feature X</Switch>
    </div>
  );
}
