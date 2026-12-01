"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/tailgrids/sheet";

export default function SheetScrollablePreview() {
  const SKELETON_ITEMS = Array.from({ length: 20 });

  return (
    <SheetTrigger>
      <Button size="sm" appearance="outline">
        Open Terms of Service
      </Button>
      <Sheet side="right">
        <SheetHeader>
          <SheetTitle>Terms of Service</SheetTitle>
          <SheetDescription>
            Please read our terms of service carefully before using our
            platform.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-6 overflow-y-auto pt-2 pr-1">
          {SKELETON_ITEMS.map((_, i) => (
            <div key={i} className="flex flex-col gap-2">
              <h4 className="text-sm font-semibold text-title">
                Section {i + 1}
              </h4>
              <p className="text-sm text-muted-foreground">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          ))}
        </div>

        <SheetFooter showCloseButton />
      </Sheet>
    </SheetTrigger>
  );
}
