"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "@/components/tailgrids/popover";
import { Trash1 } from "@tailgrids/icons";

export default function PopoverActionsPreview() {
  return (
    <PopoverTrigger>
      <Button variant="default">Item Actions</Button>
      <Popover className="min-w-64">
        <PopoverHeader>
          <PopoverTitle>Manage this item</PopoverTitle>
          <PopoverDescription>
            Choose an action to perform on the selected record.
          </PopoverDescription>
        </PopoverHeader>

        <div className="mt-6 flex items-center justify-end gap-2">
          <Button size="sm" appearance="outline">
            Cancel
          </Button>
          <Button size="sm" variant="destructive">
            <Trash1 size={16} />
            Delete
          </Button>
        </div>
      </Popover>
    </PopoverTrigger>
  );
}
