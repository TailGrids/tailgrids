"use client";

import { Button } from "@/registry/core/button";
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "@/registry/core/popover";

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
