"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/tailgrids/select";
import { FieldLabel } from "@/components/tailgrids/field";

export default function SelectMultiplePreview() {
  return (
    <div className="w-50">
      <Select selectionMode="multiple" name="fruits" defaultValue={["apple"]}>
        <FieldLabel>Select Fruits</FieldLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem id="apple">Apple</SelectItem>
          <SelectItem id="banana">Banana</SelectItem>
          <SelectItem id="orange">Orange</SelectItem>
          <SelectItem id="strawberry">Strawberry</SelectItem>
          <SelectItem id="blueberry">Blueberry</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
