"use client";

import { RadioGroup, RadioGroupItem } from "@/components/tailgrids/radio-input";

export default function RadioDefaultCheckedPreview() {
  return (
    <RadioGroup defaultValue="pro" aria-label="Plan">
      <RadioGroupItem value="basic">Basic Plan</RadioGroupItem>
      <RadioGroupItem value="pro">Pro Plan</RadioGroupItem>
      <RadioGroupItem value="enterprise">Enterprise Plan</RadioGroupItem>
    </RadioGroup>
  );
}
