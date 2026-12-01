"use client";

import {
  AlertDialog,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/components/tailgrids/alert-dialog";
import { Button } from "@/components/tailgrids/button";
import { useState } from "react";

export default function AlertDialogControlledPreview() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-100 w-full items-center justify-center p-10 dark:bg-black/20">
      <Button onPress={() => setIsOpen(true)}>Open</Button>

      <AlertDialog isOpen={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogHeader>
          <AlertDialogTitle>Unlock Pro Insights</AlertDialogTitle>
          <AlertDialogDescription>
            Join 10,000+ businesses using our Pro tools to scale.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button onPress={() => setIsOpen(false)}>Proceed</Button>
        </AlertDialogFooter>
      </AlertDialog>
    </div>
  );
}
