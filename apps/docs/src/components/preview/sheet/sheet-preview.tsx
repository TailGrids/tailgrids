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

export default function SheetPreview() {
  return (
    <SheetTrigger>
      <Button>Open Sheet</Button>
      <Sheet side="right">
        <SheetHeader>
          <SheetTitle>Sheet Title</SheetTitle>
          <SheetDescription>
            Sheets are side panels that slide from the edge of the screen.
          </SheetDescription>
        </SheetHeader>
        <p>
          This is a basic sheet component. It&apos;s built on top of React Aria
          Modal and Dialog components, providing a highly accessible and
          customizable way to display extra content without losing the page
          context.
        </p>
        <SheetFooter showCloseButton />
      </Sheet>
    </SheetTrigger>
  );
}
