"use client";

import { buttonVariants } from "@/registry/core/button";
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/registry/core/dropdown";

export default function DropdownWithSectionPreview() {
  return (
    <DropdownMenuTrigger>
      <button className={buttonVariants({ variant: "default", size: "sm" })}>
        With Section
      </button>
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
