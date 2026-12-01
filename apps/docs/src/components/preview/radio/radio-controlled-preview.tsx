"use client";

import { RadioGroup, RadioGroupItem } from "@/components/tailgrids/radio-input";
import { useState } from "react";

export default function RadioControlledPreview() {
  const [selected, setSelected] = useState("option1");

  return (
    <div className="flex flex-col gap-3">
      <RadioGroup value={selected} onChange={setSelected} aria-label="Option">
        <RadioGroupItem value="option1">Option 1</RadioGroupItem>
        <RadioGroupItem value="option2">Option 2</RadioGroupItem>
        <RadioGroupItem value="option3">Option 3</RadioGroupItem>
      </RadioGroup>
      <p className="text-sm text-muted-foreground">Selected: {selected}</p>
    </div>
  );
}
