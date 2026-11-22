import { Button } from "@/components/tailgrids/core/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/tailgrids/core/dialog";
import {
  Dialog as UiDialog,
  DialogTitle as UiDialogTitle
} from "@/components/ui/dialog";

export function Page({ isOpen, onOpenChange, legacy }) {
  return (
    <div>
      <Dialog>
        <DialogHeader>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Description</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="text-text-100">Body copy</p>
        </DialogBody>
        <DialogFooter>
          <DialogClose appearance="outline">Cancel</DialogClose>
          <Button slot="close">Confirm</Button>
        </DialogFooter>
      </Dialog>
      <Dialog isOpen={isOpen} onOpenChange={onOpenChange} showCloseButton={false}>
        <DialogTitle>Controlled</DialogTitle>
      </Dialog>
      <Dialog className="p-6 border-base-100 bg-background-100">
        <DialogTitle className="text-title-50">Styled</DialogTitle>
      </Dialog>
      <UiDialog>
        <UiDialogTitle>Other library</UiDialogTitle>
      </UiDialog>
    </div>
  );
}
