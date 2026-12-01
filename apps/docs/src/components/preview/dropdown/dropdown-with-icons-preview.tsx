"use client";

import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/tailgrids/dropdown";
import { Copy4, MenuMeatballs1, Pencil1, Trash1 } from "@tailgrids/icons";
import { Button } from "react-aria-components";

export default function DropdownWithIconsPreview() {
  return (
    <DropdownMenuTrigger>
      <Button className="rounded-full border p-3 text-title hover:bg-accent outline-none">
        <MenuMeatballs1 />
      </Button>
      <DropdownMenu className="border p-1.5">
        <DropdownMenuItem>
          <Pencil1 className="size-4" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Copy4 className="size-4" />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator className="-mx-1.5 my-1.5" />
        <DropdownMenuItem variant="destructive">
          <Trash1 className="size-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  );
}
