"use client";

import { Button } from "@/components/tailgrids/button";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/tailgrids/dropdown";

export default function DropdownWithSeparatorPreview() {
  return (
    <DropdownMenuTrigger>
      <Button variant="default" size="sm">
        Actions
      </Button>
      <DropdownMenu className="p-1.5">
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator className="-mx-1.5 my-1.5" />
        <DropdownMenuItem>Delete</DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  );
}
