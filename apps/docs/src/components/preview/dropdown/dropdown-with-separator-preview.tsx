"use client";

import { buttonVariants } from "@/registry/core/button";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/registry/core/dropdown";

export default function DropdownWithSeparatorPreview() {
  return (
    <DropdownMenuTrigger>
      <button className={buttonVariants({ variant: "default", size: "sm" })}>
        Actions
      </button>
      <DropdownMenu className="p-1.5">
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator className="-mx-1.5 my-1.5" />
        <DropdownMenuItem>Delete</DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  );
}
