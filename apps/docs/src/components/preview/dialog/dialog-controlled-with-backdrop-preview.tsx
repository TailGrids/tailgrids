"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/tailgrids/dialog";
import { useState } from "react";

export default function DialogControlledWithBackdropPreview() {
  const [showModal, setShowModal] = useState<boolean>(false);
  return (
    <div>
      <Button variant="destructive" onPress={() => setShowModal(true)}>
        Delete Account
      </Button>

      <Dialog isOpen={showModal} onOpenChange={setShowModal}>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove all of your data from our servers.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-2">
          <DialogClose autoFocus size="sm">
            Cancel
          </DialogClose>
          <Button variant="destructive" size="sm" slot="close">
            Yes, Delete Account
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
