import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText
} from "@/components/tailgrids/input-group";
import { FieldLabel } from "@/components/tailgrids/field";
import { TextField } from "@/components/tailgrids/text-field";
import { Locked3, Search1 } from "@tailgrids/icons";

export default function InputGroupAddonPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 p-4">
      {/* Icon Inline Start */}
      <TextField>
        <FieldLabel>Search with Icon</FieldLabel>

        <InputGroup>
          <InputGroupAddon align="inline-start">
            <Search1 className="size-4.5" />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search components..." />
        </InputGroup>
      </TextField>

      {/* Text Inline End */}
      <TextField>
        <FieldLabel>Email Address</FieldLabel>

        <InputGroup>
          <InputGroupInput placeholder="johndoe" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>@tailgrids.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </TextField>

      {/* Both Sides */}
      <TextField>
        <FieldLabel>Secure Payment</FieldLabel>

        <InputGroup>
          <InputGroupAddon align="inline-start">
            <Locked3 className="size-4.5" />
          </InputGroupAddon>
          <InputGroupInput placeholder="Amount" type="number" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </TextField>
    </div>
  );
}
