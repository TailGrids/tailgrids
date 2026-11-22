"use client";

import {
  FieldDescription,
  FieldLabel
} from "@/registry/core/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from "@/registry/core/otp-input";
import { TextField } from "@/registry/core/text-field";

export default function OtpInputDefaultPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <TextField>
        <FieldLabel>4-Digit Code</FieldLabel>
        <InputOTP maxLength={4} id="otp-default">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} className="ml-2" />
            <InputOTPSlot index={2} className="ml-2" />
            <InputOTPSlot index={3} className="ml-2" />
          </InputOTPGroup>
        </InputOTP>
        <FieldDescription>
          Try typing or pasting a 4-digit number.
        </FieldDescription>
      </TextField>
    </div>
  );
}
