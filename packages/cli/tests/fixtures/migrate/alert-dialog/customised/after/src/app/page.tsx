import { AlertDialog } from "@/components/tailgrids/alert-dialog";
import { Button } from "@/components/tailgrids/button";
import {
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/tailgrids/dialog";
import { OverlayWrapper } from "@/components/tailgrids/overlay";

export function Page({ isOpen, onOpenChange, isDismissable }) {
  return (
    <OverlayWrapper>
      <Button>Open</Button>
      <AlertDialog>
        <DialogHeader>
          <DialogTitle>Delete item</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose appearance="outline">Cancel</DialogClose>
          <Button variant="destructive">Delete</Button>
        </DialogFooter>
      </AlertDialog>
      <AlertDialog
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        isDismissable={isDismissable}
        isKeyboardDismissDisabled
      >
        <DialogTitle>Controlled</DialogTitle>
      </AlertDialog>
    </OverlayWrapper>
  );
}
