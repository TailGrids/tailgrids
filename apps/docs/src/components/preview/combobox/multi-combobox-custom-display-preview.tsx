"use client";

import {
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  MultiCombobox,
  MultiComboboxContext,
  MultiComboboxDisplay
} from "@/components/tailgrids/combobox";
import { FieldLabel } from "@/components/tailgrids/field";
import { XmarkCircle2x } from "@tailgrids/icons";
import React from "react";
import type { Key } from "react-aria-components";

const frameworks = [
  { id: "nextjs", name: "Next.js" },
  { id: "react", name: "React" },
  { id: "tailwind", name: "Tailwind CSS" },
  { id: "typescript", name: "TypeScript" },
  { id: "astro", name: "Astro" }
];

export default function MultiComboboxCustomDisplayPreview() {
  return (
    <div className="w-full max-w-sm">
      <MultiCombobox items={frameworks}>
        <FieldLabel>Frameworks</FieldLabel>

        <ComboboxInput placeholder="Select frameworks...">
          <ComboboxTrigger />
        </ComboboxInput>

        <MultiComboboxDisplay
          renderTag={key => {
            const framework = frameworks.find(f => f.id === key);

            return (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary dark:bg-primary/15">
                {framework?.name || key}
                <MultiComboboxContextConsumer id={key} />
              </span>
            );
          }}
        />

        <ComboboxContent>
          <ComboboxList>
            {frameworks.map(framework => (
              <ComboboxItem
                key={framework.id}
                id={framework.id}
                textValue={framework.name}
              >
                {framework.name}
              </ComboboxItem>
            ))}
          </ComboboxList>
          <ComboboxEmpty>No frameworks found</ComboboxEmpty>
        </ComboboxContent>
      </MultiCombobox>
    </div>
  );
}

function MultiComboboxContextConsumer({ id }: { id: Key }) {
  const context = React.useContext(MultiComboboxContext);
  return (
    <button
      type="button"
      onClick={() => context?.removeKey(id)}
      className="ml-1 outline-none hover:text-primary/70"
    >
      <XmarkCircle2x className="size-3" />
    </button>
  );
}
