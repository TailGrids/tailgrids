"use client";

import { Checkbox } from "@/components/tailgrids/checkbox";

export default function CheckboxSizesPreview() {
  return (
    <div className="flex items-center gap-6">
      <Checkbox size="sm" defaultSelected>
        Small checkbox
      </Checkbox>
      <Checkbox size="md" defaultSelected>
        Medium checkbox
      </Checkbox>
    </div>
  );
}
