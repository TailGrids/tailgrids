"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/tailgrids/dialog";
import { useState } from "react";

export default function DialogControlledPreview() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-100 w-full items-center justify-center p-10 dark:bg-black/20">
      <Button onPress={() => setIsOpen(true)}>Open</Button>

      <Dialog isOpen={isOpen} onOpenChange={setIsOpen}>
        <DialogHeader>
          <DialogTitle>Unlock Pro Insights</DialogTitle>
          <DialogDescription>
            Join 10,000+ businesses using our Pro tools to scale.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onPress={() => setIsOpen(false)}>Close</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
