import { Button } from "@/components/tailgrids/core/button";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetTitle,
  SheetTrigger
} from "@/components/tailgrids/core/sheet";

export function Page({ side }) {
  return (
    <Sheet>
      <SheetTrigger className="bg-primary-500 text-title-50">Open</SheetTrigger>
      <SheetOverlay>
        <SheetContent side="right" showCloseButton={false} className="bg-background-100">
          <SheetHeader>
            <SheetTitle>Title</SheetTitle>
            <SheetDescription>Description</SheetDescription>
          </SheetHeader>
          <SheetBody className="text-text-100">Body</SheetBody>
          <SheetFooter>
            <SheetClose className="border-base-100">Close</SheetClose>
          </SheetFooter>
        </SheetContent>
      </SheetOverlay>
    </Sheet>
  );
}
