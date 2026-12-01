"use client";

import { RadioGroup, RadioGroupItem } from "@/components/tailgrids/radio-input";

export default function RadioGroupPreview() {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1 text-sm font-medium text-title">
        Select a plan
      </legend>
      <RadioGroup defaultValue="pro" aria-label="Select a plan">
        <RadioGroupItem value="basic">Basic - $9/month</RadioGroupItem>
        <RadioGroupItem value="pro">Pro - $29/month</RadioGroupItem>
        <RadioGroupItem value="enterprise">Enterprise - $99/month</RadioGroupItem>
      </RadioGroup>
    </fieldset>
  );
}
