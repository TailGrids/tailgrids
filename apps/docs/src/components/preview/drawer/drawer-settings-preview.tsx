"use client";

import { buttonVariants } from "@/registry/core/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from "@/registry/core/drawer";
import { Label } from "@/registry/core/label";
import { Gear1 } from "@tailgrids/icons";
import { Switch } from "react-aria-components";

const switchStyles =
  "group inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-input transition-colors data-[selected]:bg-primary disabled:cursor-not-allowed disabled:opacity-50";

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
      <Switch defaultSelected={defaultSelected} className={switchStyles}>
        <span className="pointer-events-none block size-5 rounded-full bg-background shadow-sm transition-transform data-[selected]:translate-x-5" />
      </Switch>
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
