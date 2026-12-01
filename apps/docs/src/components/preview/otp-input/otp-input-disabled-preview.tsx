"use client";

import { FieldLabel } from "@/components/tailgrids/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from "@/components/tailgrids/otp-input";
import { TextField } from "@/components/tailgrids/text-field";

export default function OtpInputDisabledPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <TextField>
        <FieldLabel>Disabled Input</FieldLabel>
        <InputOTP disabled maxLength={4} id="otp-disabled">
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
