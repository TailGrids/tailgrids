"use client";

import { Button } from "@/components/tailgrids/button";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/tailgrids/dropdown";

export default function DropdownPreview() {
  return (
    <DropdownMenuTrigger>
      <Button variant="default" size="sm">
        Open Menu
      </Button>
      <DropdownMenu className="p-1.5">
        <DropdownMenuItem onAction={() => alert("Edit")}>Edit</DropdownMenuItem>
        <DropdownMenuItem onAction={() => alert("Duplicate")}>
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem onAction={() => alert("Archive")}>
          Archive
        </DropdownMenuItem>

        <DropdownMenuSeparator className="-mx-1.5 my-1.5" />

        <DropdownMenuItem>Sign Out</DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  );
}
