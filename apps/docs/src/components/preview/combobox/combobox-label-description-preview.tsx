"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger
} from "@/components/tailgrids/combobox";
import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";

export default function ComboboxLabelDescriptionPreview() {
  return (
    <div className="w-full max-w-xs">
      <Combobox>
        <FieldLabel>Favorite Language</FieldLabel>
        <ComboboxInput placeholder="Select a language">
          <ComboboxTrigger />
        </ComboboxInput>
        <FieldDescription>
          Choose the language you use most often.
        </FieldDescription>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem id="js">JavaScript</ComboboxItem>
            <ComboboxItem id="ts">TypeScript</ComboboxItem>
            <ComboboxItem id="python">Python</ComboboxItem>
            <ComboboxItem id="rust">Rust</ComboboxItem>
            <ComboboxItem id="go">Go</ComboboxItem>
          </ComboboxList>
          <ComboboxEmpty>No results found</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
