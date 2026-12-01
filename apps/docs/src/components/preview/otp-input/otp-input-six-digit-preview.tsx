"use client";

import {
  FieldDescription,
  FieldLabel
} from "@/components/tailgrids/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot
} from "@/components/tailgrids/otp-input";
import { TextField } from "@/components/tailgrids/text-field";

export default function OtpInputSixDigitPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <TextField>
        <FieldLabel>6-Digit Verification Code</FieldLabel>
        <InputOTP maxLength={6} id="otp-six">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} className="ml-2" />
            <InputOTPSlot index={2} className="ml-2" />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} className="ml-2" />
            <InputOTPSlot index={5} className="ml-2" />
          </InputOTPGroup>
        </InputOTP>
        <FieldDescription>
          A divider appears automatically after the first 3 digits.
        </FieldDescription>
      </TextField>
    </div>
  );
}
