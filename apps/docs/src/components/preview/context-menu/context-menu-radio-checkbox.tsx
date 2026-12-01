"use client";

import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger
} from "@/components/tailgrids/context-menu";
import * as React from "react";

function toSet(keys: "all" | Iterable<React.Key>) {
  return new Set<string>(
    keys === "all" ? [] : [...keys].map(key => String(key))
  );
}

export function ContextMenuRadioCheckbox() {
  const [bookmarks, setBookmarks] = React.useState<Set<string>>(
    new Set(["bookmarks"])
  );
  const [theme, setTheme] = React.useState<Set<string>>(new Set(["system"]));

  return (
    <div className="flex flex-col gap-6 sm:flex-row w-full">
      <ContextMenuTrigger className="flex h-37.5 w-1/2 max-w-75 items-center justify-center rounded-md border border-dashed border-border text-sm">
        Right click for checkboxes
        <ContextMenu
          className="w-64"
          selectionMode="multiple"
          selectedKeys={bookmarks}
          onSelectionChange={keys => setBookmarks(toSet(keys))}
        >
          <ContextMenuGroup>
            <ContextMenuLabel>Page Settings</ContextMenuLabel>
            <ContextMenuItem id="bookmarks">Show Bookmarks Bar</ContextMenuItem>
            <ContextMenuItem id="urls">Show Full URLs</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenu>
      </ContextMenuTrigger>

      <ContextMenuTrigger className="flex h-37.5 w-full max-w-75 items-center justify-center rounded-md border border-dashed border-border text-sm">
        Right click for options
        <ContextMenu
          className="w-64"
          selectionMode="single"
          selectedKeys={theme}
          onSelectionChange={keys => setTheme(toSet(keys))}
        >
          <ContextMenuGroup>
            <ContextMenuLabel>Appearance</ContextMenuLabel>
            <ContextMenuItem id="light">Light Mode</ContextMenuItem>
            <ContextMenuItem id="dark">Dark Mode</ContextMenuItem>
            <ContextMenuItem id="system">System Default</ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuItem>Reset to Defaults</ContextMenuItem>
        </ContextMenu>
      </ContextMenuTrigger>
    </div>
  );
}
