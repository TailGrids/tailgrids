"use client";

import { Spinner } from "@/components/tailgrids/spinner";

export default function SpinnerTypesPreview() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <Spinner type="default" />
        <span className="text-xs text-muted-foreground">Default</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner type="dotted" />
        <span className="text-xs text-muted-foreground">Dotted</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner type="dotted-round" />
        <span className="text-xs text-muted-foreground">Dotted Round</span>
      </div>
    </div>
  );
}
