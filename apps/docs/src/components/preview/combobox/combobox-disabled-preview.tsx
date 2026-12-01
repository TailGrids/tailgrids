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

export default function ComboboxDisabledPreview() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-8">
      <Combobox isDisabled aria-label="Disabled combobox">
        <ComboboxInput placeholder="Disabled combobox">
          <ComboboxTrigger />
        </ComboboxInput>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem id="apple">Apple</ComboboxItem>
          </ComboboxList>
          <ComboboxEmpty>No results found</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>

      <Combobox aria-label="Options">
        <ComboboxInput placeholder="Select an option">
          <ComboboxTrigger />
        </ComboboxInput>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem id="1">Available Option</ComboboxItem>
            <ComboboxItem id="2" isDisabled>
              Disabled Option
            </ComboboxItem>
            <ComboboxItem id="3">Another Option</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
