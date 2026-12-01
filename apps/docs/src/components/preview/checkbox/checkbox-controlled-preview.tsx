"use client";

import { Checkbox } from "@/components/tailgrids/checkbox";
import { useState } from "react";

export default function CheckboxControlledPreview() {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <Checkbox isSelected={isSelected} onChange={setIsSelected}>
        Subscribe to newsletter
      </Checkbox>
      <p className="text-sm text-muted-foreground">
        {isSelected ? "Subscribed" : "Not subscribed"}
      </p>
    </div>
  );
}
