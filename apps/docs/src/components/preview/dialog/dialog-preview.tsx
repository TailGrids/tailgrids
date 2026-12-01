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

export default function DialogPreview() {
  return (
    <DialogTrigger>
      <Button>Open Dialog</Button>
      <Dialog className="w-sm">
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
          <DialogDescription>
            This is a basic dialog with a title, description, and a close
            button.
          </DialogDescription>
        </DialogHeader>
        <p>
          Dialogs are used to display content in a layer above the main page.
          They can be used to show information, ask a question, or collect input
          from the user.
        </p>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <Button slot="close">Confirm</Button>
        </DialogFooter>
      </Dialog>
    </DialogTrigger>
  );
}
