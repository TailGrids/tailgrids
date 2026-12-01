"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea
} from "@/components/tailgrids/input-group";
import { Microphone1, Paperclip2, Send4 } from "@tailgrids/icons";
import { useState } from "react";

export default function InputGroupTextareaPreview() {
  const [value, setValue] = useState("");

  const handleSend = () => {
    if (value.trim()) {
      setValue("");
    }
  };

  return (
    <div className="w-full max-w-lg">
      <InputGroup className="flex-col items-stretch px-2 py-1.5 shadow-sm transition-all hover:border-ring/50 focus-within:shadow-md">
        <InputGroupTextarea
          placeholder="Ask AI anything..."
          className="min-h-22 resize-none py-2.5 text-sm"
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <InputGroupAddon
          align="block-end"
          className="flex items-center justify-between gap-1 px-1 pb-1.5"
        >
          <InputGroupButton
            size="icon-sm"
            aria-label="Add attachment"
            className="text-muted-foreground hover:bg-accent hover:text-title"
          >
            <Paperclip2 className="size-5" />
          </InputGroupButton>

          <div>
            <InputGroupButton
              size="icon-sm"
              aria-label="Voice input"
              className="text-muted-foreground transition-colors hover:bg-accent hover:text-title"
            >
              <Microphone1 className="size-5" />
            </InputGroupButton>

            <InputGroupButton
              size="icon-sm"
              aria-label="Send message"
              className="text-muted-foreground transition-colors hover:bg-accent hover:text-title"
              onPress={handleSend}
            >
              <Send4 className="size-5" />
            </InputGroupButton>
          </div>
        </InputGroupAddon>
      </InputGroup>

      <div className="mt-3 px-4 text-center text-xs text-muted-foreground">
        AI can make mistakes. Consider verifying important information.
      </div>
    </div>
  );
}
