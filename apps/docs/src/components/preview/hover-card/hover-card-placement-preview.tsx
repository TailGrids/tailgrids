"use client";

import { HoverCard, HoverCardTrigger } from "@/components/tailgrids/hover-card";

export default function HoverCardPlacementPreview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 p-10">
      <HoverCardTrigger>
        <a href="#" className={triggerStyles}>
          Top Start
        </a>
        <HoverCard placement="top start" offset={6} className="w-48">
          <p>
            This hover card is placed on the <strong>top</strong> and aligned to
            the <strong>start</strong>.
          </p>
        </HoverCard>
      </HoverCardTrigger>

      <HoverCardTrigger>
        <a href="#" className={triggerStyles}>
          Bottom End
        </a>
        <HoverCard placement="bottom end" offset={6} className="w-48">
          <p>
            This hover card is placed on the <strong>bottom</strong> and aligned
            to the <strong>end</strong>.
          </p>
        </HoverCard>
      </HoverCardTrigger>
    </div>
  );
}

const triggerStyles =
  "inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none";
