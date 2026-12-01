"use client";

import { Description } from "@/components/tailgrids/description";
import { Input } from "@/components/tailgrids/input";
import { Label } from "@/components/tailgrids/label";

export default function DescriptionWithoutFieldPreview() {
  return (
    <div className="mx-auto grid w-full max-w-sm gap-2">
      <Label htmlFor="email">Email</Label>
      <Input
        id="email"
        placeholder="Enter your email"
        aria-describedby="email-description"
      />
      <Description id="email-description">
        We will never share your email with anyone else.
      </Description>
    </div>
  );
}
