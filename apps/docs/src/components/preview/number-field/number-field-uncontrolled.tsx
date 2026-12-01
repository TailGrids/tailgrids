"use client";

import { FieldDescription, FieldLabel } from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import {
  NumberField,
  NumberFieldAction,
  NumberFieldGroup
} from "@/components/tailgrids/number-field";
import { Minus, Plus } from "@tailgrids/icons";

export default function NumberFieldUncontrolled() {
  return (
    <div className="mx-auto flex w-full max-w-2xs flex-col gap-2">
      <NumberField
        className="w-full"
        defaultValue={3}
        minValue={1}
        maxValue={10}
      >
        <FieldLabel>Table capacity</FieldLabel>

        <NumberFieldGroup>
          <Input placeholder="0" className="px-13" />
          <NumberFieldAction slot="decrement">
            <Minus />
          </NumberFieldAction>
          <NumberFieldAction slot="increment">
            <Plus />
          </NumberFieldAction>
        </NumberFieldGroup>

        <FieldDescription>Maximum number of seats per booking.</FieldDescription>
      </NumberField>
    </div>
  );
}
