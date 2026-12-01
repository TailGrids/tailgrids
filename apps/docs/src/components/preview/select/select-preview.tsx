"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/tailgrids/select";

export default function SelectPreview() {
  return (
    <div className="w-full max-w-50">
      <Select placeholder="Select a fruit" aria-label="Fruit">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem id="apple">Apple</SelectItem>
          <SelectItem id="banana">Banana</SelectItem>
          <SelectItem id="orange">Orange</SelectItem>
          <SelectItem id="grape">Grape</SelectItem>
          <SelectItem id="strawberry">Strawberry</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
