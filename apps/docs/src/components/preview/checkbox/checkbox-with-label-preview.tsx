"use client";

import { Checkbox } from "@/components/tailgrids/checkbox";

export default function CheckboxWithLabelPreview() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox defaultSelected>Remember Me</Checkbox>
      <Checkbox isIndeterminate>Select all</Checkbox>
      <Checkbox isDisabled defaultSelected>
        Disabled and selected
      </Checkbox>
    </div>
  );
}
