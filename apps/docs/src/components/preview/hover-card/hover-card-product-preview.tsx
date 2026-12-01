"use client";

import { HoverCard, HoverCardTrigger } from "@/components/tailgrids/hover-card";
import Image from "next/image";

export default function HoverCardProductPreview() {
  return (
    <div className="flex justify-center p-10">
      <HoverCardTrigger>
        <a
          href="#"
          className="border-b border-dashed border-title/50 font-semibold text-title transition-colors hover:border-title"
        >
          Luxury Building
        </a>

        <HoverCard className="w-64 overflow-hidden p-0">
          <div className="relative h-40 w-full">
            <Image
              src={"/docs/images/demo/building.webp"}
              alt="Product"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-2 p-4">
            <div className="flex items-start justify-between">
              <h4 className="text-sm font-bold text-title">Luxury Building</h4>
              <span className="text-sm font-bold text-primary">$4900.00</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Experience unparalleled comfort and elegance in this modern
              architectural masterpiece located in the heart of the city.
            </p>
            <button className="mt-2 w-full rounded bg-title py-2 text-[10px] font-bold tracking-widest text-background uppercase transition-colors hover:bg-title/90">
              View Details
            </button>
          </div>
        </HoverCard>
      </HoverCardTrigger>
    </div>
  );
}
