"use client";

import { Description } from "@/registry/core/description";
import { Input } from "@/registry/core/input";
import { Label } from "@/registry/core/label";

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
