"use client";

import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIndicator,
  AlertTitle
} from "@/components/tailgrids/alert";

export function AlertPreview() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <Alert variant="success">
        <AlertIndicator />
        <AlertContent>
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>
            Your changes have been saved successfully.
          </AlertDescription>
        </AlertContent>
      </Alert>
    </div>
  );
}
