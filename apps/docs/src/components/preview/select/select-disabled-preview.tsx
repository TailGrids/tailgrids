"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/tailgrids/select";
import { FieldLabel } from "@/components/tailgrids/field";

export default function SelectDisabledPreview() {
  return (
    <div className="flex w-full max-w-50 flex-col gap-4">
      <div className="space-y-2">
        <Select placeholder="Select a plan">
          <FieldLabel>Disabled Item</FieldLabel>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem id="basic">Basic Plan</SelectItem>
            <SelectItem id="standard">Standard Plan</SelectItem>
            <SelectItem id="premium" isDisabled>
              Premium Plan (Disabled)
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Select placeholder="Select an option" isDisabled>
          <FieldLabel>Disabled Select</FieldLabel>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem id="option1">Option 1</SelectItem>
            <SelectItem id="option2">Option 2</SelectItem>
            <SelectItem id="option3">Option 3</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
