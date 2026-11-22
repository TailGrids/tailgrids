"use client";

import { FieldDescription, FieldLabel } from "@/registry/core/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from "@/registry/core/otp-input";
import { TextField } from "@/registry/core/text-field";

export default function OtpInputCustomPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <div className="rounded-xl border border-border bg-muted/50 p-6">
        <h3 className="mb-4 text-center text-sm font-semibold text-title">
          Secure Login
        </h3>
        <TextField>
          <FieldLabel className="sr-only">Verification code</FieldLabel>
          <InputOTP maxLength={4} id="otp-custom">
            <InputOTPGroup>
              <InputOTPSlot index={0} className="border-primary/30" />
              <InputOTPSlot index={1} className="ml-2 border-primary/30" />
              <InputOTPSlot index={2} className="ml-2 border-primary/30" />
              <InputOTPSlot index={3} className="ml-2 border-primary/30" />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            Enter the code sent to your device.
          </FieldDescription>
        </TextField>
      </div>
    </div>
  );
}
