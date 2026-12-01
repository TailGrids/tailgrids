"use client";

import { Button } from "@/components/tailgrids/button";
import {
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  MultiCombobox,
  MultiComboboxDisplay
} from "@/components/tailgrids/combobox";
import { useState } from "react";
import type { Key } from "react-aria-components";

export default function MultiComboboxControlledPreview() {
  const [values, setValues] = useState<Key[]>(["apple", "banana"]);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex w-full items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Selected: {values.length} items
        </p>
        <Button
          variant="default"
          appearance="outline"
          size="sm"
          onPress={() => setValues([])}
          isDisabled={values.length === 0}
        >
          Clear Selection
        </Button>
      </div>

      <MultiCombobox value={values} onChange={setValues}>
        <ComboboxInput placeholder="Select fruits">
          <ComboboxTrigger />
        </ComboboxInput>
        <MultiComboboxDisplay className="capitalize" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem id="apple">Apple</ComboboxItem>
            <ComboboxItem id="banana">Banana</ComboboxItem>
            <ComboboxItem id="orange">Orange</ComboboxItem>
            <ComboboxItem id="grape">Grape</ComboboxItem>
            <ComboboxItem id="strawberry">Strawberry</ComboboxItem>
          </ComboboxList>
          <ComboboxEmpty>No results found</ComboboxEmpty>
        </ComboboxContent>
      </MultiCombobox>
    </div>
  );
}
