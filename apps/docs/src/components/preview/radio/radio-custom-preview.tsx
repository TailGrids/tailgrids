"use client";

import { RadioGroup, RadioGroupItem } from "@/components/tailgrids/radio-input";

export default function RadioCustomPreview() {
  return (
    <RadioGroup defaultValue="personal" aria-label="License">
      <RadioGroupItem
        value="personal"
        className="w-full rounded-lg border border-border p-4 transition-colors data-[selected]:border-primary data-[selected]:bg-primary/10 data-[hovered]:bg-accent dark:data-[selected]:bg-primary/15"
      >
        Personal License
      </RadioGroupItem>
      <RadioGroupItem
        value="business"
        className="w-full rounded-lg border border-border p-4 transition-colors data-[selected]:border-primary data-[selected]:bg-primary/10 data-[hovered]:bg-accent dark:data-[selected]:bg-primary/15"
      >
        Business License
      </RadioGroupItem>
    </RadioGroup>
  );
}
