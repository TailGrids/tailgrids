"use client";

import { buttonVariants } from "@/components/tailgrids/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from "@/components/tailgrids/drawer";

export default function DrawerPreview() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger className={buttonVariants()}>Open Drawer</DrawerTrigger>
      <DrawerContent side="bottom">
        <DrawerHeader>
          <DrawerTitle>Drawer Title</DrawerTitle>
          <DrawerDescription>
            Drawers are gesture-driven panels that slide from the edge of the
            screen.
          </DrawerDescription>
        </DrawerHeader>
        <p>
          This is a basic drawer component. It&apos;s built on top of React Aria
          Modal and Dialog components, providing a highly accessible and
          customizable way to display extra content. You can drag it down to
          close it.
        </p>
        <DrawerFooter showCloseButton />
      </DrawerContent>
    </Drawer>
  );
}
