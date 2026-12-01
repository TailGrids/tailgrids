"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "@/components/tailgrids/popover";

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
