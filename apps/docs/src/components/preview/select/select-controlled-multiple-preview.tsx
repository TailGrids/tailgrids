"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/tailgrids/select";
import { FieldLabel } from "@/components/tailgrids/field";
import { useState } from "react";
import type { Key } from "react-aria-components";

export default function SelectControlledMultiplePreview() {
  const [selected, setSelected] = useState<Key[]>(["react"]);

  return (
    <div className="flex w-full max-w-64 flex-col gap-4">
      <Select
        selectionMode="multiple"
        value={selected}
        onChange={setSelected}
      >
        <FieldLabel>Programming Frameworks</FieldLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem id="react">React</SelectItem>
          <SelectItem id="vue">Vue</SelectItem>
          <SelectItem id="angular">Angular</SelectItem>
          <SelectItem id="svelte">Svelte</SelectItem>
          <SelectItem id="nextjs">Next.js</SelectItem>
        </SelectContent>
      </Select>

      <p className="text-sm text-muted-foreground">
        Selected count:{" "}
        <span className="font-medium text-title">{selected.length}</span>
      </p>
    </div>
  );
}
