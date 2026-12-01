"use client";

import { Label } from "@/components/tailgrids/label";
import {
  NativeSelect,
  NativeSelectOption
} from "@/components/tailgrids/native-select";

export default function LabelSelectPreview() {
  return (
    <div className="mx-auto w-full max-w-sm p-8">
      <div className="grid grid-cols-1 gap-2">
        <Label htmlFor="country">Country</Label>
        <NativeSelect id="country" defaultValue="">
          <NativeSelectOption value="" disabled>
            Select a country
          </NativeSelectOption>
          <NativeSelectOption value="us">United States</NativeSelectOption>
          <NativeSelectOption value="ca">Canada</NativeSelectOption>
          <NativeSelectOption value="uk">United Kingdom</NativeSelectOption>
        </NativeSelect>
      </div>
    </div>
  );
}
