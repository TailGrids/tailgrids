"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger
} from "@/components/tailgrids/combobox";

export default function ComboboxSectionsPreview() {
  return (
    <div className="w-full max-w-xs">
      <Combobox aria-label="Animal">
        <ComboboxInput placeholder="Select an animal">
          <ComboboxTrigger />
        </ComboboxInput>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxGroup>
              <ComboboxLabel>Mammals</ComboboxLabel>
              <ComboboxItem id="dog">Dog</ComboboxItem>
              <ComboboxItem id="cat">Cat</ComboboxItem>
              <ComboboxItem id="elephant">Elephant</ComboboxItem>
            </ComboboxGroup>
            <ComboboxSeparator />
            <ComboboxGroup>
              <ComboboxLabel>Birds</ComboboxLabel>
              <ComboboxItem id="eagle">Eagle</ComboboxItem>
              <ComboboxItem id="parrot">Parrot</ComboboxItem>
              <ComboboxItem id="penguin">Penguin</ComboboxItem>
            </ComboboxGroup>
          </ComboboxList>
          <ComboboxEmpty>No results found</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
