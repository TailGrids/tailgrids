"use client";

import { Button } from "@/registry/core/button";
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "@/registry/core/popover";

export default function PopoverPreview() {
  return (
    <PopoverTrigger>
      <Button appearance="outline">Open Popover</Button>
      <Popover>
        <PopoverHeader>
          <PopoverTitle>Popover Title</PopoverTitle>
          <PopoverDescription>
            This is a popover with heading and description.
          </PopoverDescription>
        </PopoverHeader>
      </Popover>
    </PopoverTrigger>
  );
}
