"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList
} from "@/components/tailgrids/combobox/combobox";
import { FileText, Gear1, Message1, Search1, User2 } from "@tailgrids/icons";

const commands = [
  {
    id: "search-docs",
    name: "Search Documentation",
    icon: Search1,
    shortcut: "⌘D"
  },
  { id: "new-file", name: "Create New File", icon: FileText, shortcut: "⌘N" },
  { id: "settings", name: "Open Settings", icon: Gear1, shortcut: "⌘S" },
  { id: "profile", name: "View Profile", icon: User2, shortcut: "⌘P" },
  { id: "feedback", name: "Send Feedback", icon: Message1, shortcut: "⌘F" }
];

export default function ComboboxCommandPreview() {
  return (
    <div className="w-full max-w-md">
      <div className="overflow-hidden rounded-xl border border-border bg-popover shadow-2xl">
        <Combobox items={commands} aria-label="Command">
          <ComboboxInput
            placeholder="Type a command or search..."
            className="pl-10 text-base"
          >
            <Search1 className="pointer-events-none absolute left-4 size-5 text-muted-foreground" />
          </ComboboxInput>
          <ComboboxContent>
            <ComboboxList className="p-2">
              {commands.map(command => (
                <ComboboxItem
                  key={command.id}
                  id={command.id}
                  textValue={command.name}
                  className="pl-3"
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-3">
                      <command.icon className="size-4 text-muted-foreground" />
                      <span className="text-sm font-medium">
                        {command.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-medium text-muted-foreground">
                      {command.shortcut}
                    </span>
                  </div>
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  );
}
