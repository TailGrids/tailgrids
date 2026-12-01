"use client";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage
} from "@/components/tailgrids/avatar";
import { buttonVariants } from "@/components/tailgrids/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from "@/components/tailgrids/drawer";
import { Separator } from "@/components/tailgrids/separator";
import { Envelope1, MapMarker5, Phone } from "@tailgrids/icons";

export default function DrawerProfilePreview() {
  return (
    <Drawer>
      <DrawerTrigger className={buttonVariants({ appearance: "outline" })}>
        View Profile
      </DrawerTrigger>
      <DrawerContent side="bottom" className="sm:mx-auto sm:max-w-md">
        <DrawerHeader className="text-center sm:text-center">
          <div className="mx-auto mb-4 flex justify-center">
            <Avatar size="xxl">
              <AvatarImage
                src="/docs/images/avatar/avatar-2.webp"
                alt="Ahmed Tusar"
              />
              <AvatarFallback>AT</AvatarFallback>
              <AvatarBadge status="online" size="xxl" />
            </Avatar>
          </div>
          <DrawerTitle className="text-xl">Ahmed Tusar</DrawerTitle>
          <DrawerDescription>Software Engineer</DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-4 px-6 py-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Envelope1 className="size-4" />
            ahmed.tusar@mail.com
          </div>
          <Separator />
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Phone className="size-4" />
            +1 (555) 123-4567
          </div>
          <Separator />
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapMarker5 className="size-4" />
            Dhaka, Bangladesh
          </div>
        </div>
        <DrawerFooter>
          <DrawerClose className={buttonVariants({ className: "w-full" })}>
            Send Message
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
