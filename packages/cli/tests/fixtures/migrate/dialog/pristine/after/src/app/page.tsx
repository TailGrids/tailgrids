import { Button } from "@/components/tailgrids/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/tailgrids/dialog";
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
          <p className="text-muted-foreground">Body copy</p>
        </DialogBody>
        <DialogFooter>
          <DialogClose appearance="outline">Cancel</DialogClose>
          <Button slot="close">Confirm</Button>
        </DialogFooter>
      </Dialog>
      <Dialog isOpen={isOpen} onOpenChange={onOpenChange} showCloseButton={false}>
        <DialogTitle>Controlled</DialogTitle>
      </Dialog>
      <Dialog className="p-6 border-border bg-background">
        <DialogTitle className="text-title">Styled</DialogTitle>
      </Dialog>
      <UiDialog>
        <UiDialogTitle>Other library</UiDialogTitle>
      </UiDialog>
    </div>
  );
}
