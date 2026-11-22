"use client";

import { Button } from "@/registry/core/button";
import {
  Popover,
  PopoverDescription,
  PopoverTrigger
} from "@/registry/core/popover";

export default function PopoverSimplePreview() {
  return (
    <PopoverTrigger>
      <Button variant="ghost">Show Info</Button>
      <Popover className="min-w-64">
        <PopoverDescription>
          A minimal popover with just a single line of text content.
        </PopoverDescription>
      </Popover>
    </PopoverTrigger>
  );
}
