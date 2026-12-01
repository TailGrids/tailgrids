"use client";

import { Button } from "@/components/tailgrids/button";
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/tailgrids/dropdown";

export default function DropdownWithSectionPreview() {
  return (
    <DropdownMenuTrigger>
      <Button variant="default" size="sm">
        With Section
      </Button>
      <DropdownMenu className="p-1.5">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>

          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem>Delete</DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="-mx-1.5 my-1.5" />

        <DropdownMenuGroup>
          <DropdownMenuLabel>More</DropdownMenuLabel>

          <DropdownMenuItem>Share</DropdownMenuItem>
          <DropdownMenuItem>Print</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenu>
    </DropdownMenuTrigger>
  );
}
