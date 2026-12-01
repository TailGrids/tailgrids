"use client";

import { FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { useId } from "react";

export default function InputCustomPreview() {
  const id = useId();

  return (
    <div className="mx-auto grid w-full max-w-sm gap-2">
      <FieldLabel htmlFor={id}>Custom Style</FieldLabel>
      <Input
        id={id}
        placeholder="Type something..."
        className="rounded-full border-primary bg-primary/10 focus-visible:border-primary focus-visible:ring-primary/20 dark:bg-primary/15"
      />
    </div>
  );
}
