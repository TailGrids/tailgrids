"use client";

import { Field, FieldLabel } from "@/components/tailgrids/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from "@/components/tailgrids/otp-input";

export default function OtpInputPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <Field>
        <FieldLabel>4-Digit Code</FieldLabel>
        <InputOTP maxLength={4} id="otp-preview">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} className="ml-2" />
            <InputOTPSlot index={2} className="ml-2" />
            <InputOTPSlot index={3} className="ml-2" />
          </InputOTPGroup>
        </InputOTP>
      </Field>
    </div>
  );
}
