"use client";

import { buttonVariants } from "@/components/tailgrids/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from "@/components/tailgrids/drawer";
import { Label } from "@/components/tailgrids/label";
import { Gear1 } from "@tailgrids/icons";
import { Switch } from "@/components/tailgrids/switch";


function SettingsRow({
  label,
  description,
  defaultSelected
}: {
  label: string;
  description: string;
  defaultSelected?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-1">
        <Label className="text-base">{label}</Label>
        <span className="text-sm text-muted-foreground">{description}</span>
      </div>
      <Switch aria-label={label} defaultSelected={defaultSelected} />
    </div>
  );
}

export default function DrawerSettingsPreview() {
  return (
    <Drawer>
      <DrawerTrigger className={buttonVariants({ appearance: "outline" })}>
        <Gear1 className="mr-2 size-4" />
        Quick Settings
      </DrawerTrigger>
      <DrawerContent side="bottom" className="sm:mx-auto sm:max-w-sm">
        <DrawerHeader>
          <DrawerTitle>Preferences</DrawerTitle>
          <DrawerDescription>
            Manage your notification settings.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-6 px-6 pt-4 pb-6">
          <SettingsRow
            label="Push Notifications"
            description="Receive alerts on your device."
            defaultSelected
          />
          <SettingsRow
            label="Email Digests"
            description="Weekly summary of activity."
          />
          <SettingsRow
            label="Marketing Emails"
            description="Promotions and offers."
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
