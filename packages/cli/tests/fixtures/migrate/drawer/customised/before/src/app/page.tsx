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
} from "@/components/tailgrids/core/drawer";

export function Page({ isOpen, onOpenChange, side }) {
  return (
    <Drawer>
      <DrawerTrigger className="bg-primary-500">Open</DrawerTrigger>
      <DrawerContent side="bottom" showHandle={false}>
        <DrawerHeader>
          <DrawerTitle>Title</DrawerTitle>
          <DrawerDescription>Description</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="text-text-100">Body</DrawerBody>
        <DrawerFooter>
          <DrawerClose className="border-base-100">Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
