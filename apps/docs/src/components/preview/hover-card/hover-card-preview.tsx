"use client";

import { HoverCard, HoverCardTrigger } from "@/components/tailgrids/hover-card";

export default function HoverCardPreview() {
  return (
    <HoverCardTrigger>
      <a href="#" className="text-title">
        Hover Me
      </a>
      <HoverCard>
        <p className="p-2">Hover Card Content</p>
      </HoverCard>
    </HoverCardTrigger>
  );
}
