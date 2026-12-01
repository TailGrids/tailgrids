"use client";

import {
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
  FieldTitle
} from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";

export default function FieldSetPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-10 p-4">
      <FieldSet className="flex w-full flex-col gap-6">
        <div>
          <FieldTitle className="mb-1 block text-lg font-semibold text-title">
            Profile
          </FieldTitle>
          <FieldDescription>Update your personal information.</FieldDescription>
        </div>

        <FieldGroup>
          <TextField>
            <FieldLabel htmlFor="profile-name">Full name</FieldLabel>
            <Input id="profile-name" placeholder="Evil Rabbit" />
          </TextField>

          <TextField>
            <FieldLabel htmlFor="profile-email">Email</FieldLabel>
            <Input
              id="profile-email"
              type="email"
              placeholder="rabbit@pimjo.com"
            />
            <FieldDescription>
              This will be used for account recovery.
            </FieldDescription>
          </TextField>

          <FieldSeparator />

          <TextField>
            <FieldLabel htmlFor="profile-website">Website</FieldLabel>
            <Input
              id="profile-website"
              type="url"
              placeholder="https://pimjo.com/"
            />
          </TextField>
        </FieldGroup>
      </FieldSet>
    </div>
  );
}
