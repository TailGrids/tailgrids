import { Button } from "@/components/tailgrids/button";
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
} from "@/components/tailgrids/sheet";

export function Page({ side }) {
  return (
    <Sheet>
      <SheetTrigger className="bg-primary text-title">Open</SheetTrigger>
      <SheetOverlay>
        <SheetContent side="right" showCloseButton={false} className="bg-background">
          <SheetHeader>
            <SheetTitle>Title</SheetTitle>
            <SheetDescription>Description</SheetDescription>
          </SheetHeader>
          <SheetBody className="text-muted-foreground">Body</SheetBody>
          <SheetFooter>
            <SheetClose className="border-border">Close</SheetClose>
          </SheetFooter>
        </SheetContent>
      </SheetOverlay>
    </Sheet>
  );
}
