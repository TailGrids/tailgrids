"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/tailgrids/select";

export default function SelectCustomValuesPreview() {
  return (
    <div className="flex w-55 flex-col gap-4">
      <Select defaultValue="pro" aria-label="Plan">
        <SelectTrigger>
          <SelectValue className="**:items-start" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem id="free" textValue="Free Plan">
            <div className="flex flex-col">
              <span className="font-medium">Free Plan</span>
              <span className="text-xs text-muted-foreground italic">
                Limited features
              </span>
            </div>
          </SelectItem>
          <SelectItem id="pro" textValue="Pro Plan">
            <div className="flex flex-col">
              <span className="font-medium">Pro Plan</span>
              <span className="text-xs text-muted-foreground italic">
                All features included
              </span>
            </div>
          </SelectItem>
          <SelectItem id="enterprise" textValue="Enterprise Plan">
            <div className="flex flex-col">
              <span className="font-medium">Enterprise Plan</span>
              <span className="text-xs text-muted-foreground italic">
                Advanced security
              </span>
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
