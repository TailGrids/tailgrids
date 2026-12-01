"use client";

import { Button, buttonVariants } from "@/components/tailgrids/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/tailgrids/dialog";
import {
  Envelope1,
  FileTextMultiple,
  Link1AngularRight
} from "@tailgrids/icons";

export default function DialogMultipleActionsPreview() {
  return (
    <DialogTrigger>
      <Button className={buttonVariants({ size: "sm" })}>Share Document</Button>
      <Dialog className="w-md">
        <DialogHeader>
          <DialogTitle>Share This Document</DialogTitle>
          <DialogDescription>
            Choose how you want to share this document with others.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="flex items-center gap-3 rounded-lg border border-border p-3 text-left transition hover:bg-muted/50"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/15">
              <Envelope1 />
            </span>
            <div>
              <p className="text-sm font-medium text-title">Share via Email</p>
              <p className="text-xs text-muted-foreground">
                Send a link directly to their inbox
              </p>
            </div>
          </button>

          <button
            type="button"
            className="flex items-center gap-3 rounded-lg border border-border p-3 text-left transition hover:bg-muted/50"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success dark:bg-success/15">
              <Link1AngularRight />
            </span>
            <div>
              <p className="text-sm font-medium text-title">Copy Link</p>
              <p className="text-xs text-muted-foreground">
                Copy a shareable link to your clipboard
              </p>
            </div>
          </button>

          <button
            type="button"
            className="flex items-center gap-3 rounded-lg border border-border p-3 text-left transition hover:bg-muted/50"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-warning/10 text-warning dark:bg-warning/15">
              <FileTextMultiple />
            </span>
            <div>
              <p className="text-sm font-medium text-title">Embed Document</p>
              <p className="text-xs text-muted-foreground">
                Get an embed code for websites or apps
              </p>
            </div>
          </button>
        </div>
        <DialogFooter>
          <DialogClose size="sm">Cancel</DialogClose>
        </DialogFooter>
      </Dialog>
    </DialogTrigger>
  );
}
