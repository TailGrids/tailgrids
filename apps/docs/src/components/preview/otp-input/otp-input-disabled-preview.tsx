"use client";

import { FieldLabel } from "@/registry/core/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from "@/registry/core/otp-input";
import { TextField } from "@/registry/core/text-field";

export default function OtpInputDisabledPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <TextField isDisabled>
        <FieldLabel>Disabled Input</FieldLabel>
        <InputOTP maxLength={4} id="otp-disabled">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} className="ml-2" />
            <InputOTPSlot index={2} className="ml-2" />
            <InputOTPSlot index={3} className="ml-2" />
          </InputOTPGroup>
        </InputOTP>
      </TextField>
    </div>
  );
}
