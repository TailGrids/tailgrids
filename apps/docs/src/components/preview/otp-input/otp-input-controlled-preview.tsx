"use client";

import {
  FieldDescription,
  FieldLabel
} from "@/components/tailgrids/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from "@/components/tailgrids/otp-input";
import { TextField } from "@/components/tailgrids/text-field";
import { useState } from "react";

export default function OtpInputControlledPreview() {
  const [value, setValue] = useState("");

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <TextField>
        <FieldLabel>Controlled Value</FieldLabel>
        <InputOTP maxLength={4} value={value} onChange={setValue} id="otp-controlled">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} className="ml-2" />
            <InputOTPSlot index={2} className="ml-2" />
            <InputOTPSlot index={3} className="ml-2" />
          </InputOTPGroup>
        </InputOTP>
        <FieldDescription>Current value: {value || "—"}</FieldDescription>
      </TextField>
    </div>
  );
}
