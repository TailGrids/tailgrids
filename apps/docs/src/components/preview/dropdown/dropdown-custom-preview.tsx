"use client";

import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/tailgrids/dropdown";
import {
  ChevronDown,
  CreditCard,
  Exit,
  Gear1,
  UserCircle1
} from "@tailgrids/icons";
import { Button } from "react-aria-components";

export default function DropdownCustomPreview() {
  return (
    <DropdownMenuTrigger>
      <Button className="group flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-title shadow-sm transition-all outline-none hover:bg-accent focus-visible:bg-accent">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-tr from-white to-primary text-[10px] lowercase text-white">
          jd
        </div>
        John Doe
        <ChevronDown className="size-4 text-muted-foreground transition-transform group-aria-expanded:rotate-180" />
      </Button>
      <DropdownMenu className="min-h-30 min-w-56 p-1.5">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuItem className="cursor-pointer gap-2.5 py-2">
            <UserCircle1 className="size-5" />
            <span>My Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer gap-2.5 py-2">
            <Gear1 className="size-5" />
            <span>Settings</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer gap-2.5 py-2">
            <CreditCard className="size-5" />
            <span>Billing</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="-mx-1.5 my-1" />
        <DropdownMenuItem
          variant="destructive"
          className="cursor-pointer gap-2.5 py-2"
        >
          <Exit className="size-5" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  );
}
