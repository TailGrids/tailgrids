"use client";

import { Button } from "@/components/tailgrids/button";
import {
  FieldDescription,
  FieldError,
  FieldLabel
} from "@/components/tailgrids/field";
import { Input } from "@/components/tailgrids/input";
import { TextField } from "@/components/tailgrids/text-field";
import { useRef, useState, type FormEvent } from "react";
import { Form } from "react-aria-components";

export default function FieldWithValidationPreview() {
  const [submitted, setSubmitted] = useState(false);
  const [passwordValue, setPasswordValue] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);
    formRef.current?.reset();
  };

  return (
    <Form
      onSubmit={handleSubmit}
      validationBehavior="native"
      ref={formRef}
      className="flex w-full max-w-sm flex-col items-center gap-6 p-4"
    >
      <TextField
        className="w-full"
        name="email"
        type="email"
        isRequired
        validate={v =>
          !v
            ? "Email is required."
            : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
              ? "Please enter a valid email address."
              : null
        }
      >
        <FieldLabel>Email address</FieldLabel>

        <Input name="email" type="email" placeholder="you@example.com" />

        <FieldDescription>We&apos;ll never share your email.</FieldDescription>

        <FieldError>
          {validation => validation.validationErrors.join(", ")}
        </FieldError>
      </TextField>

      <TextField
        className="w-full"
        name="password"
        type="password"
        isRequired
        validate={v =>
          !v
            ? "Password is required."
            : v.length < 8
              ? "Password must be at least 8 characters."
              : null
        }
      >
        <FieldLabel>Password</FieldLabel>
        <Input
          name="password"
          type="password"
          placeholder="Enter your password"
          value={passwordValue}
          onChange={e => setPasswordValue(e.target.value)}
        />
        <FieldDescription>We&apos;ll never share your email.</FieldDescription>

        <FieldError>
          {validation => validation.validationErrors.join(", ")}
        </FieldError>
      </TextField>

      <TextField
        className="w-full"
        name="confirmPassword"
        type="password"
        isRequired
        validate={v =>
          !v
            ? "Please confirm your password."
            : v !== passwordValue
              ? "Passwords do not match."
              : null
        }
      >
        <FieldLabel>Confirm password</FieldLabel>
        <Input
          name="confirmPassword"
          type="password"
          placeholder="Confirm your password"
        />
        <FieldDescription>Re-enter your password.</FieldDescription>

        <FieldError>
          {validation => validation.validationErrors.join(", ")}
        </FieldError>
      </TextField>

      {submitted && (
        <div className="flex w-full max-w-sm flex-col items-center gap-4 p-4">
          <div className="text-sm font-medium text-success">
            Form submitted successfully!
          </div>
        </div>
      )}

      <Button type="submit" className="w-full">
        Create account
      </Button>
    </Form>
  );
}
