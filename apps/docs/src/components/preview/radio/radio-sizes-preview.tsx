"use client";

import { RadioGroup, RadioGroupItem } from "@/components/tailgrids/radio-input";

export default function RadioSizesPreview() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <RadioGroup defaultValue="sm" aria-label="Small size">
        <RadioGroupItem size="sm" value="sm">
          Small radio
        </RadioGroupItem>
      </RadioGroup>
      <RadioGroup defaultValue="md" aria-label="Medium size">
        <RadioGroupItem size="md" value="md">
          Medium radio
        </RadioGroupItem>
      </RadioGroup>
    </div>
  );
}
