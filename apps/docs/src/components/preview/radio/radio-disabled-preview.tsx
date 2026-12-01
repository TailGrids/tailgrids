"use client";

import { RadioGroup, RadioGroupItem } from "@/components/tailgrids/radio-input";

export default function RadioDisabledPreview() {
  return (
    <RadioGroup isDisabled defaultValue="checked" aria-label="Disabled options">
      <RadioGroupItem value="disabled">Disabled option</RadioGroupItem>
      <RadioGroupItem value="checked">Disabled checked</RadioGroupItem>
    </RadioGroup>
  );
}
