"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/tailgrids/select";
import { Description } from "@/components/tailgrids/description";
import { useState } from "react";
import type { Key } from "react-aria-components";

export default function SelectControlledPreview() {
  const [animal, setAnimal] = useState<Key | null>("");

  return (
    <div className="min-w-50">
      <Select value={animal} onChange={setAnimal} aria-label="Animal">
        <SelectTrigger className="w-full min-w-56">
          <SelectValue />
        </SelectTrigger>
        <Description>
          Selected animal:{" "}
          {animal ? (
            <span className="font-medium capitalize">{animal}</span>
          ) : (
            <span>No animal selected</span>
          )}
        </Description>
        <SelectContent>
          <SelectItem id="cat">Cat</SelectItem>
          <SelectItem id="dog">Dog</SelectItem>
          <SelectItem id="hamster">Hamster</SelectItem>
          <SelectItem id="parrot">Parrot</SelectItem>
          <SelectItem id="rabbit">Rabbit</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
