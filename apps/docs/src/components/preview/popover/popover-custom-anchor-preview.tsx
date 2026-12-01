"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle
} from "@/components/tailgrids/popover";
import { InfoCircle } from "@tailgrids/icons";
import { useRef, useState } from "react";

export default function PopoverCustomAnchorPreview() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLParagraphElement>(null);

  return (
    <>
      <div className="flex items-center gap-5">
        <Button appearance="outline" onPress={() => setIsOpen(v => !v)}>
          Open Popover
        </Button>

        <p ref={triggerRef} className="text-muted-foreground">
          <InfoCircle size={16} />
        </p>
      </div>

      <Popover
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        triggerRef={triggerRef}
        className="max-w-64"
        placement="right"
      >
        <PopoverHeader>
          <PopoverTitle>Custom Anchor</PopoverTitle>
          <PopoverDescription>
            The popover is anchored to the info icon on the right.
          </PopoverDescription>
        </PopoverHeader>
      </Popover>
    </>
  );
}
