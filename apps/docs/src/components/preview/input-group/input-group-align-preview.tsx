"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea
} from "@/components/tailgrids/input-group";
import { FieldLabel } from "@/components/tailgrids/field";
import { TextField } from "@/components/tailgrids/text-field";
import { useState } from "react";

export default function InputGroupAlignPreview() {
  const [headerValue, setHeaderValue] = useState("");
  const [commentValue, setCommentValue] = useState("");

  return (
    <div className="flex w-full max-w-sm flex-col gap-10 p-4">
      {/* Block Start */}
      <TextField>
        <FieldLabel>Header Addon</FieldLabel>

        <InputGroup className="flex-col items-stretch overflow-hidden">
          <InputGroupAddon
            align="block-start"
            className="w-full justify-start rounded-t-lg border-b border-border bg-muted py-2"
          >
            <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Support Message
            </span>
          </InputGroupAddon>

          <InputGroupTextarea
            placeholder="Type your message here..."
            className="px-3 py-3"
            value={headerValue}
            onChange={e => setHeaderValue(e.target.value)}
          />
        </InputGroup>
      </TextField>

      {/* Block End */}
      <TextField>
        <FieldLabel>Footer Actions</FieldLabel>

        <InputGroup className="flex-col items-stretch overflow-hidden">
          <InputGroupTextarea
            placeholder="Add a comment..."
            className="px-3 py-3"
            value={commentValue}
            onChange={e => setCommentValue(e.target.value)}
          />

          <InputGroupAddon
            align="block-end"
            className="w-full justify-end gap-3 rounded-b-lg border-t border-border bg-muted px-3 py-1.5"
          >
            <span className="mr-auto text-xs text-muted-foreground">
              Supports Markdown
            </span>

            <InputGroupButton
              size="xs"
              className="p-0 opacity-75 hover:bg-transparent"
              onPress={() => setCommentValue("")}
            >
              Cancel
            </InputGroupButton>
            <InputGroupButton
              size="xs"
              variant="default"
              className="px-0"
              isDisabled={!commentValue.trim()}
              onPress={() => {
                if (commentValue.trim()) {
                  setCommentValue("");
                }
              }}
            >
              Comment
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </TextField>
    </div>
  );
}
