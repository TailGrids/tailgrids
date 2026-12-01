"use client";

import { Button } from "@/components/tailgrids/button";
import { Input } from "@/components/tailgrids/input";
import { Label } from "@/components/tailgrids/label";
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/tailgrids/sheet";
import { useState } from "react";

export default function SheetFormPreview() {
  const [formData, setFormData] = useState({
    name: "Pedro Duarte",
    username: "@peduarte"
  });

  return (
    <SheetTrigger>
      <Button>Edit Profile</Button>
      <Sheet side="right" className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Edit Profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label className="text-sm font-medium text-muted-foreground">
              Name
            </Label>
            <Input
              type="text"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-sm font-medium text-muted-foreground">
              Username
            </Label>
            <Input
              type="text"
              value={formData.username}
              onChange={e =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
          </div>
        </div>

        <SheetFooter>
          <SheetClose>Cancel</SheetClose>
          <SheetClose
            appearance="default"
            onPress={() => console.log("Saved", formData)}
          >
            Save changes
          </SheetClose>
        </SheetFooter>
      </Sheet>
    </SheetTrigger>
  );
}
