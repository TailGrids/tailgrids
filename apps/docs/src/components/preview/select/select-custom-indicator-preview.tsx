"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/tailgrids/select";
import { Search1 } from "@tailgrids/icons";

export default function SelectCustomIndicatorPreview() {
  return (
    <div className="flex w-full max-w-50 flex-col gap-4">
      <Select aria-label="Fruit">
        <SelectTrigger>
          <Search1 className="size-4 text-muted-foreground" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem id="apple">Apple</SelectItem>
          <SelectItem id="banana">Banana</SelectItem>
          <SelectItem id="orange">Orange</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
