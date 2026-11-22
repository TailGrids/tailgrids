"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import { Input } from "@/registry/core/input";
import { SearchField } from "@/registry/core/search-field";

export default function FieldWithSearchFieldPreview() {
  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-sm p-4">
      <SearchField className="w-full">
        <FieldLabel>Search</FieldLabel>
        <Input placeholder="Search documents..." />
        <FieldDescription>
          Search across all your documents and files.
        </FieldDescription>
      </SearchField>
    </div>
  );
}
