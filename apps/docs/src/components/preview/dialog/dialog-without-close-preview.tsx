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
import { Input } from "@/components/tailgrids/input";
import { Label } from "@/components/tailgrids/label";

export default function DialogWithoutClosePreview() {
  return (
    <DialogTrigger>
      <Button appearance="outline">Share</Button>

      <Dialog showCloseButton={false} className="w-sm">
        <DialogHeader>
          <DialogTitle>Share link</DialogTitle>
          <DialogDescription>
            Anyone who has this link will be able to view this.
          </DialogDescription>
        </DialogHeader>

        <div className="grid flex-1 gap-2">
          <Label htmlFor="share-link" className="sr-only">
            Link
          </Label>
          <Input
            id="share-link"
            defaultValue="https://tailgrids.com/docs/components/dialog"
            readOnly
          />
        </div>

        <DialogFooter className="sm:justify-start">
          <DialogClose size="sm">Close</DialogClose>
        </DialogFooter>
      </Dialog>
    </DialogTrigger>
  );
}
