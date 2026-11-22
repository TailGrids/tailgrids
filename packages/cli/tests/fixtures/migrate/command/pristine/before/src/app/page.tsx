"use client";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut
} from "@/components/tailgrids/core/command";
import { useState } from "react";

export function Page() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Command className="border border-border-color-base-100">
        <CommandInput placeholder="Search..." />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem textValue="Calendar">Calendar</CommandItem>
            <CommandItem textValue="Profile">
              Profile
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator className="bg-border-color-base-50" />
        </CommandList>
      </Command>

      <CommandDialog isOpen={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Command..." />
        <CommandList>
          <CommandGroup heading="Settings">
            <CommandItem>Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
}
