"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger
} from "@/registry/core/combobox";
import { FieldError, FieldLabel } from "@/registry/core/field";

export default function ComboboxValidationPreview() {
  return (
    <div className="w-full max-w-xs">
      <Combobox isInvalid isRequired>
        <FieldLabel>Required Selection</FieldLabel>
        <ComboboxInput placeholder="Select a framework">
          <ComboboxTrigger />
        </ComboboxInput>
        <FieldError>Please select a framework to continue.</FieldError>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem id="nextjs">Next.js</ComboboxItem>
            <ComboboxItem id="react">React</ComboboxItem>
            <ComboboxItem id="remix">Remix</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
