"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "@/components/tailgrids/popover";

export default function PopoverDefaultPreview() {
  return (
    <PopoverTrigger>
      <Button appearance="outline">Open Popover</Button>
      <Popover className="max-w-xs">
        <PopoverHeader>
          <PopoverTitle>Heads up!</PopoverTitle>
          <PopoverDescription>
            Popovers are great for showing small bits of context without
            navigating away from the current page.
          </PopoverDescription>
        </PopoverHeader>
      </Popover>
    </PopoverTrigger>
  );
}
