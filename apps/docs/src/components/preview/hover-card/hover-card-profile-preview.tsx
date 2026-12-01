"use client";

import Logo from "@/assets/logo/light-mode.svg";
import { HoverCard, HoverCardTrigger } from "@/components/tailgrids/hover-card";
import Image from "next/image";

export default function HoverCardProfilePreview() {
  return (
    <div className="flex justify-center p-10">
      <HoverCardTrigger>
        <a
          href="https://github.com/tailgrids"
          className="font-medium text-primary hover:text-primary/70 hover:underline"
        >
          @tailgrids
        </a>
        <HoverCard className="w-sm p-4">
          <div className="flex gap-4">
            <div className="relative shrink-0">
              <Image src={Logo} width={120} height={40} alt="Tailgrids Logo" />
            </div>
            <div className="flex-1">
              <div className="space-y-1">
                <h4 className="text-lg font-semibold text-title">Tailgrids</h4>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Premium Tailwind CSS UI Components and Blocks for Web
                  Projects. Built for developers.
                </p>
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                    Verified
                  </span>
                  <span className="text-[10px] text-muted-foreground">•</span>
                  <span className="text-[10px] text-muted-foreground">
                    Started: 2021
                  </span>
                </div>
              </div>
            </div>
          </div>
        </HoverCard>
      </HoverCardTrigger>
    </div>
  );
}
