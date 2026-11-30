import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from "@/components/tailgrids/drawer";

export function Page({ isOpen, onOpenChange, side }) {
  return (
    <Drawer>
      <DrawerTrigger className="bg-primary">Open</DrawerTrigger>
      <DrawerContent side="bottom" showHandle={false}>
        <DrawerHeader>
          <DrawerTitle>Title</DrawerTitle>
          <DrawerDescription>Description</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="text-muted-foreground">Body</DrawerBody>
        <DrawerFooter>
          <DrawerClose className="border-border">Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
