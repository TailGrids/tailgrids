"use client";

import { Button } from "@/components/tailgrids/button";
import {
  FieldDescription,
  FieldError,
  FieldLabel
} from "@/components/tailgrids/field";
import { Textarea } from "@/components/tailgrids/text-area";
import { TextField } from "@/components/tailgrids/text-field";
import { useState, type FormEvent } from "react";
import { Form } from "react-aria-components";

export default function TextAreaWithValidationPreview() {
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);
    if (message.trim().length >= 12) {
      setMessage("");
    }
  };

  return (
    <Form className="w-full max-w-md space-y-4" onSubmit={handleSubmit}>
      <TextField
        name="message"
        isRequired
        validate={value =>
          value.trim().length < 12
            ? "Please enter at least 12 characters."
            : null
        }
      >
        <FieldLabel>Message</FieldLabel>
        <Textarea
          rows={5}
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Tell us what happened..."
        />
        <FieldDescription>
          Add enough detail so we can respond with the right context.
        </FieldDescription>
        <FieldError>
          {validation => validation.validationErrors.join(" ")}
        </FieldError>
      </TextField>

      {submitted && (
        <div className="text-sm font-medium text-success">
          Form submitted successfully!
        </div>
      )}

      <Button type="submit">Submit</Button>
    </Form>
  );
}
