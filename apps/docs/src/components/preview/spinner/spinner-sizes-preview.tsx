"use client";

import { Spinner } from "@/components/tailgrids/spinner";

export default function SpinnerSizesPreview() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <div className="flex flex-col items-center gap-2">
        <Spinner size="sm" />
        <span className="text-xs text-muted-foreground">Small</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="md" />
        <span className="text-xs text-muted-foreground">Medium</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="lg" />
        <span className="text-xs text-muted-foreground">Large</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="xl" />
        <span className="text-xs text-muted-foreground">XL</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="xxl" />
        <span className="text-xs text-muted-foreground">2XL</span>
      </div>
    </div>
  );
}
