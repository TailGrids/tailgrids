"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/registry/core/select";
import { FieldDescription, FieldLabel } from "@/registry/core/field";

export default function SelectWithLabelPreview() {
  return (
    <div className="flex w-full max-w-50 flex-col gap-4">
      <Select placeholder="Select a favorite animal">
        <FieldLabel>Favorite Animal</FieldLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem id="cat">Cat</SelectItem>
          <SelectItem id="dog">Dog</SelectItem>
          <SelectItem id="hamster">Hamster</SelectItem>
          <SelectItem id="parrot">Parrot</SelectItem>
          <SelectItem id="rabbit">Rabbit</SelectItem>
        </SelectContent>
        <FieldDescription>
          Choose an animal that you like the most.
        </FieldDescription>
      </Select>
    </div>
  );
}
