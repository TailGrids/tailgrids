"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
} from "@/components/tailgrids/input-group";
import { FieldLabel } from "@/components/tailgrids/field";
import { TextField } from "@/components/tailgrids/text-field";
import { Eye, EyeDisabled, Send4, Xmark } from "@tailgrids/icons";
import { useState } from "react";

export default function InputGroupButtonPreview() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="flex w-full max-w-sm flex-col gap-6 p-4">
      {/* Single Icon Button */}
      <TextField>
        <FieldLabel>Password Visibility</FieldLabel>

        <InputGroup>
          <InputGroupInput
            placeholder="secretpassword123"
            type={showPassword ? "text" : "password"}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              aria-label="Show password"
              className="w-fit px-0 opacity-75 hover:bg-transparent hover:opacity-100"
              onPress={() => setShowPassword(current => !current)}
            >
              {showPassword ? <EyeDisabled /> : <Eye />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </TextField>

      {/* Button with Text */}
      <TextField>
        <FieldLabel>Newsletter Subscribe</FieldLabel>
        <InputGroup>
          <InputGroupInput
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <InputGroupAddon align="inline-end" className="px-0">
            <InputGroupButton
              size="sm"
              className="px-3 hover:bg-transparent"
              onPress={() => {
                if (email) {
                  alert(`Subscribed with: ${email}`);
                  setEmail("");
                }
              }}
            >
              Subscribe
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </TextField>

      {/* Multiple Buttons */}
      <TextField>
        <FieldLabel>Chat Message</FieldLabel>
        <InputGroup>
          <InputGroupInput
            placeholder="Type a message..."
            value={message}
            onChange={e => setMessage(e.target.value)}
          />
          <InputGroupAddon align="inline-end" className="gap-1">
            {message && (
              <InputGroupButton
                className="size-6 p-0 opacity-75 hover:bg-transparent hover:opacity-100 [&>svg]:size-6!"
                aria-label="Clear"
                onPress={() => setMessage("")}
              >
                <Xmark />
              </InputGroupButton>
            )}

            <InputGroupButton
              size="icon-xs"
              className="h-auto w-auto px-0 text-primary opacity-75 hover:bg-transparent hover:opacity-100"
              aria-label="Send"
              isDisabled={!message.trim()}
              onPress={() => {
                if (message) {
                  alert(`Message sent: ${message}`);
                  setMessage("");
                }
              }}
            >
              <Send4 className="size-4" />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </TextField>
    </div>
  );
}
