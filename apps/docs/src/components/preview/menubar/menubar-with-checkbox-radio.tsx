"use client";

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger
} from "@/components/tailgrids/menubar";
import * as React from "react";

function toSet(keys: "all" | Iterable<React.Key>) {
  return new Set<string>(
    keys === "all" ? [] : [...keys].map(key => String(key))
  );
}

export default function MenubarWithCheckboxRadio() {
  const [preferences, setPreferences] = React.useState<Set<string>>(
    new Set(["bookmarks"])
  );
  const [layout, setLayout] = React.useState<Set<string>>(new Set(["vertical"]));

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>

        <MenubarContent
          selectionMode="multiple"
          selectedKeys={preferences}
          onSelectionChange={keys => setPreferences(toSet(keys))}
        >
          <MenubarItem id="bookmarks">
            Always Show Bookmarks Bar
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Reload</MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      <MenubarMenu>
        <MenubarTrigger>Profiles</MenubarTrigger>

        <MenubarContent
          selectionMode="single"
          selectedKeys={layout}
          onSelectionChange={keys => setLayout(toSet(keys))}
        >
          <MenubarLabel>Layout</MenubarLabel>
          <MenubarItem id="vertical">Vertical</MenubarItem>
          <MenubarItem id="horizontal">Horizontal</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Edit Profiles...</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
