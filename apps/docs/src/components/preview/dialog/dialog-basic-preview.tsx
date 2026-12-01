"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/tailgrids/dialog";
import { InfoCircle } from "@tailgrids/icons";

export default function DialogBasicPreview() {
  return (
    <DialogTrigger>
      <Button>Show Information</Button>

      <Dialog className="max-w-120">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-primary/15">
              <InfoCircle />
            </span>
            <DialogTitle>Update Available</DialogTitle>
          </div>
          <DialogDescription>
            A new version of the application is available. Please update to
            enjoy the latest features and improvements.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-lg bg-muted/50 p-4">
          <h4 className="mb-2 text-sm font-medium text-title">
            What&apos;s new in v2.4.0
          </h4>
          <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
            <li>Improved performance and stability</li>
            <li>New dashboard layout</li>
            <li>Enhanced security features</li>
            <li>Bug fixes and minor improvements</li>
          </ul>
        </div>

        <DialogFooter>
          <DialogClose>Remind Me Later</DialogClose>
          <Button slot="close">Update Now</Button>
        </DialogFooter>
      </Dialog>
    </DialogTrigger>
  );
}
