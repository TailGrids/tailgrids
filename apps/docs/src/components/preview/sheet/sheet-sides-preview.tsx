"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/tailgrids/sheet";

const SIDES = ["top", "right", "bottom", "left"] as const;

export default function SheetSidesPreview() {
  return (
    <div className="flex flex-wrap gap-4">
      {SIDES.map(side => (
        <SheetTrigger key={side}>
          <Button appearance="outline" size="sm">
            {side.charAt(0).toUpperCase() + side.slice(1)}
          </Button>
          <Sheet side={side}>
            <SheetHeader>
              <SheetTitle>Sheet Side: {side}</SheetTitle>
              <SheetDescription>
                This sheet is sliding from the {side} edge of the screen.
              </SheetDescription>
            </SheetHeader>
            <p>
              You can configure the side of the sheet by passing the{" "}
              <code>side</code> prop to <code>Sheet</code>.
            </p>
            <SheetFooter>
              <SheetClose>Close</SheetClose>
            </SheetFooter>
          </Sheet>
        </SheetTrigger>
      ))}
    </div>
  );
}
