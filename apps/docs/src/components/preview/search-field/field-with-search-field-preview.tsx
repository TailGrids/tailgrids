"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { SearchField } from "@/components/tailgrids/search-field";

export default function FieldWithSearchFieldPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-10 p-4">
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
