"use client";

import { Description } from "@/registry/ui/description";
import { Input } from "@/registry/ui/input";
import { Label } from "@/registry/ui/label";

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
