"use client";

import { Button } from "@/registry/core/button";
import { FieldError, FieldLabel } from "@/registry/core/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/registry/core/select";

export default function SelectRequiredPreview() {
  return (
    <form
      className="flex w-full max-w-50 flex-col gap-4"
      onSubmit={event => {
        event.preventDefault();
        alert("Form submitted");
      }}
    >
      <Select isRequired placeholder="Select a country">
        <FieldLabel>
          Select Country <span className="text-destructive">*</span>
        </FieldLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <FieldError>Please select a country.</FieldError>
        <SelectContent>
          <SelectItem id="usa">USA</SelectItem>
          <SelectItem id="canada">Canada</SelectItem>
          <SelectItem id="uk">UK</SelectItem>
          <SelectItem id="germany">Germany</SelectItem>
          <SelectItem id="france">France</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit" className="py-1">
        Submit Form
      </Button>
    </form>
  );
}
