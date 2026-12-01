"use client";

import { Switch } from "@/components/tailgrids/switch";
import { useState } from "react";

export default function SwitchControlledPreview() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <Switch isSelected={isDark} onChange={setIsDark} size="default">
        Dark Mode
      </Switch>
      <p className="text-sm text-muted-foreground">
        {isDark ? "Dark mode is on" : "Dark mode is off"}
      </p>
    </div>
  );
}
