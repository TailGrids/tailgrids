"use client";

import { RadioGroup, RadioGroupItem } from "@/components/tailgrids/radio-input";

export default function RadioWithoutLabelPreview() {
  return (
    <RadioGroup aria-label="Options" className="flex-row items-center gap-3">
      <RadioGroupItem value="1" size="sm" aria-label="Option 1" />
      <RadioGroupItem value="2" size="md" aria-label="Option 2" />
    </RadioGroup>
  );
}
