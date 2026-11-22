"use client";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage
} from "@/registry/core/avatar";
import { buttonVariants } from "@/registry/core/button";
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
} from "@/registry/core/drawer";
import { Separator } from "@/registry/core/separator";
import { Envelope1, MapMarker5, Phone } from "@tailgrids/icons";

export default function DrawerProfilePreview() {
  return (
    <Drawer>
      <DrawerTrigger className={buttonVariants({ appearance: "outline" })}>
        View Profile
      </DrawerTrigger>
      <DrawerContent side="bottom" className="sm:max-w-md sm:mx-auto">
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
        <DrawerBody className="px-6">
          <div className="flex flex-col gap-4 py-4">
            <div className="flex items-center gap-3 text-sm text-text-100">
              <Envelope1 className="size-4 text-text-200" />
              ahmed.tusar@mail.com
            </div>
            <Separator />
            <div className="flex items-center gap-3 text-sm text-text-100">
              <Phone className="size-4 text-text-200" />
              +1 (555) 123-4567
            </div>
            <Separator />
            <div className="flex items-center gap-3 text-sm text-text-100">
              <MapMarker5 className="size-4 text-text-200" />
              Dhaka, Bangladesh
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose className={buttonVariants({ className: "w-full" })}>
            Send Message
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
